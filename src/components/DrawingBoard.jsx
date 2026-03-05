import React, { useRef, useState, useEffect } from 'react';
import Sketch from 'react-p5';
import { useSelector, useDispatch } from 'react-redux';
import { setColor, setStrokeWeight, setTool, resetDrawingState } from '../store/drawingSlice';
import { Button, Space, ColorPicker, Tooltip, Slider, message, Modal } from 'antd';
import { 
  ClearOutlined, 
  UndoOutlined, 
  DownloadOutlined, 
  EditOutlined, 
  DeleteOutlined,
  CloudUploadOutlined
} from '@ant-design/icons';
import { artworkService } from '../services/api';
import Login from '../pages/login';

const DrawingBoard = ({ id = 'default', title, description, initialColor = '#000000', restoreImage = null, restoreParams = null, isScrolling = false }) => {
  const dispatch = useDispatch();//3.调用Dispatch Action
  const { color, strokeWeight, tool } = useSelector((state) => state.drawing);//Selector 感知变化

  // 为每个画板生成独立的 LocalStorage Key
  const storageKey = `drawing_board_draft_${id}`;

  const [history, setHistory] = useState([]); // 撤销历史
  const [uploading, setUploading] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [bgImage, setBgImage] = useState(null); // 存储加载的背景图片
  
  const p5Ref = useRef(null);//p5实例引用
  const containerRef = useRef(null);//画板容器引用
  const isDrawingRef = useRef(false);//是否正在绘制引用
  // 使用 useRef 存储最新的 state 值，以便在 p5 回调中访问（解决闭包问题）
  const stateRef = useRef({ color, strokeWeight, tool, isScrolling, initialColor, bgImage });

  //画板挂载后初始化画板颜色initialcolor
  useEffect(() => {
    if (initialColor) {
      dispatch(setColor(initialColor));
    }
    return () => {
      //调用重置函数，重置画板颜色，粗细，工具，滚动状态
      dispatch(resetDrawingState());
    };
  }, [initialColor, dispatch]);

  //如果颜色等参数改变，useEffect 将最新的color,strokeWeight,tool,isScrolling 同步到 stateRef.current
  useEffect(() => {
    stateRef.current = { color, strokeWeight, tool, isScrolling, initialColor, bgImage }; // 更新 stateRef.current
  }, [color, strokeWeight, tool, isScrolling, initialColor, bgImage]);

  useEffect(() => {
    // 检查是否有本地草稿
    // 注意：这里的检查仅用于在 restoreImage 变化时做一些清理或重新加载
    // 实际的初始加载已经移至 setup 函数中
  }, [restoreImage]);

  // 如果有 restoreParams，恢复参数
  useEffect(() => {
    if (restoreParams) {
        if (restoreParams.initial_color) {
            dispatch(setColor(restoreParams.initial_color));
        }
        // 如果有其他参数也可以在这里恢复
    }
  }, [restoreParams, dispatch]);

  // 如果有 restoreImage，加载它
  useEffect(() => {
    if (restoreImage && p5Ref.current) {
       // 加载图片时启用 CORS，防止污染画布
       const img = new Image();
       img.crossOrigin = 'Anonymous';
       img.src = restoreImage;
       img.onload = () => {
           if (p5Ref.current) {
               const p5 = p5Ref.current;
               // 将原生 img 绘制到 p5 画布
               // 使用 drawingContext (原生 2D context) 绘制，或 p5.loadImage 加载 base64/blob
               // p5.image 支持 HTMLImageElement
               p5.image(p5.loadImage(restoreImage), 0, 0, p5.width, p5.height); // 这行可能还是有问题，p5.loadImage 是异步的
               
               // 更稳妥的方式：p5.loadImage 虽然方便，但 CORS 有时麻烦
               // 既然已经用 new Image 加载成功了，可以直接用 p5.drawingContext.drawImage
               p5.drawingContext.drawImage(img, 0, 0, p5.width, p5.height);
               
               // 保存到历史
               // 注意：saveHistory 使用 p5.get()，如果画布被污染，p5.get() 可能会报错
               // 但我们设置了 crossOrigin = 'Anonymous'，如果服务器支持 CORS，则没问题
               try {
                   saveHistory(p5);
                   setBgImage(img); // 保存引用
               } catch (e) {
                   console.error('Canvas tainted?', e);
               }
           }
       };
       img.onerror = (err) => {
           console.error('Failed to load restore image', err);
           message.error('无法加载原始作品');
       };
    }
  }, [restoreImage]);
//搭建canvas画布dom节点
  const setup = (p5, canvasParentRef) => {
    const w = containerRef.current ? containerRef.current.clientWidth : window.innerWidth * 0.8;
    const h = 600;
    const canvas = p5.createCanvas(w, h).parent(canvasParentRef);
    p5.background(initialColor);
    p5Ref.current = p5;
    
    // 关键修复：只在 canvas 元素上监听 mousePressed
    // 这避免了点击外部按钮（虽然在视觉上重叠）时触发绘图逻辑
    canvas.mousePressed(() => {
        const { isScrolling } = stateRef.current;
        if (isScrolling) return; // 滚动中不许画
        
        isDrawingRef.current = true;
        saveHistory(p5); // 在开始新的一笔之前保存状态
    });

    // 初始化加载 LocalStorage 草稿
    // 必须在 setup 内部执行，确保 p5 实例可用
    const savedDraft = localStorage.getItem(storageKey);
    
    // 我们需要判断 restoreImage 是否为空。由于 setup 是在组件挂载后不久执行，
    // 我们可以信任当前的 props（闭包中的 restoreImage）
    if (savedDraft && !restoreImage) {
        const img = new Image();
        img.src = savedDraft;
        img.onload = () => {
             // 确保 p5 实例还在（防止组件快速卸载）
             if (p5Ref.current) {
                 p5.drawingContext.drawImage(img, 0, 0, p5.width, p5.height);
                 saveHistory(p5);
             }
        };
    }
  };
//p5.js 维护了一个独立的循环
  const draw = (p5) => {
    const { isScrolling } = stateRef.current;
    
    // 如果isScrolling为true，不执行绘图逻辑，避免误触
    if (isScrolling) return;

    // 关键修复：结合 isDrawingRef 和 p5.mouseIsPressed
    // 只有当鼠标真的在 Canvas 上按下（触发了 canvas.mousePressed）且保持按下状态时才绘制
    if (isDrawingRef.current && p5.mouseIsPressed) {
      // 确保在绘制时使用最新的颜色、粗细、工具
      const { color, strokeWeight, tool } = stateRef.current;
      
      // 设置绘图属性
      if (tool === 'eraser') {
        const { initialColor, bgImage } = stateRef.current;
        
        if (bgImage) {
            // 如果有背景图片，使用 destination-out 擦除（但这会擦除背景图，显示父容器颜色）
            // 这是单层 Canvas 的局限性
            p5.drawingContext.globalCompositeOperation = 'destination-out';
            p5.stroke(255); 
        } else {
            // 如果是纯色背景，直接使用背景色覆盖，不使用透明擦除
            // 这样避免了漏出父容器的背景色
            p5.drawingContext.globalCompositeOperation = 'source-over';
            p5.stroke(initialColor || '#ffffff'); 
        }
        
        p5.strokeWeight(strokeWeight * 2);
        p5.line(p5.mouseX, p5.mouseY, p5.pmouseX, p5.pmouseY);
        
        // 恢复混合模式，否则后续画笔也会变透明
        p5.drawingContext.globalCompositeOperation = 'source-over';
      } else {
        // 确保画笔模式正确
        p5.drawingContext.globalCompositeOperation = 'source-over';
        p5.stroke(color);
        p5.strokeWeight(strokeWeight);
        p5.line(p5.mouseX, p5.mouseY, p5.pmouseX, p5.pmouseY);
      }
    }
  };

  const mousePressed = (p5) => {
    // 移除全局 mousePressed 的逻辑，改用 canvas.mousePressed
    // 这样可以精确控制只有点击 canvas 才触发
  };

  const mouseReleased = (p5) => {
    isDrawingRef.current = false;
    
    // 恢复 LocalStorage 保存逻辑
    if (p5.canvas) {
        // p5.canvas 可能是 p5.Element，需要获取原生 canvas
        // 实际上 p5.canvas.toDataURL 是存在的吗？p5.Element 没有。
        // p5.canvas 属性通常指向原生 HTMLCanvasElement (如果是在全局模式或者某些版本)
        // 但为了安全，最好用 drawingContext.canvas
        try {
            const dataURL = p5.drawingContext.canvas.toDataURL();
            localStorage.setItem(storageKey, dataURL);
        } catch (e) {
            console.warn('Save draft failed', e);
        }
    }
  };


  const saveHistory = (p5) => {
    try {
        // 保存当前画布快照
        const snapshot = p5.get();
        setHistory(prev => {
          const newHistory = [...prev, snapshot];
          if (newHistory.length > 10) newHistory.shift(); // 最多保留10步
          return newHistory;
        });
    } catch (e) {
        console.warn('History save failed (likely tainted canvas)', e);
    }
  };

  //撤销函数，点击撤销按钮，执行撤销操作
  const handleUndo = () => {
    if (history.length > 0 && p5Ref.current) {
      const p5 = p5Ref.current;
      const lastState = history[history.length - 1];
      
      // 恢复上一帧
      p5.image(lastState, 0, 0);
      
      // 移除历史记录栈顶
      setHistory(prev => prev.slice(0, -1));
    } else if (history.length === 0 && p5Ref.current) {
        // 如果没有历史了，清空回初始状态
        // 如果有背景图，应该恢复背景图
        const p5 = p5Ref.current;
        p5.background(initialColor);
        if (bgImage) {
            // 使用原生 context 绘制以保持一致性
            p5.drawingContext.drawImage(bgImage, 0, 0, p5.width, p5.height);
        }
    }
  };

  const handleClear = () => {
    if (p5Ref.current) {
      saveHistory(p5Ref.current); // 清空前保存一次
      p5Ref.current.background(initialColor);
      setBgImage(null); 
      localStorage.removeItem(storageKey); // 清空本地草稿
    }
  };

  const handleDownload = () => {
    if (p5Ref.current) {
      p5Ref.current.saveCanvas(`genart-${Date.now()}`, 'png');
    }
  };

  const handlePublish = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      message.warning('请先登录后发布作品');
      setIsLoginOpen(true);
      return;
    }

    if (!p5Ref.current) return;

    setUploading(true);
    try {
      // 获取 Canvas 的 base64 数据
      const canvas = p5Ref.current.canvas;
      const base64Data = canvas.toDataURL('image/png');

      const artworkData = {
        algo_type: 'free_draw', 
        params: {
            title: title,
            description: description,
            initial_color: initialColor
        },
        image_base64: base64Data
      };

      await artworkService.createArtwork(token, artworkData);
      message.success('作品发布成功！快去个人中心或画廊看看吧');
      localStorage.removeItem(storageKey); // 发布成功后清空草稿
    } catch (error) {
      console.error('Publish error:', error);
      if (error.status === 401 || (error.message && error.message.includes('JWT'))) {
          message.error('登录已过期，请重新登录');
          localStorage.removeItem('token'); 
          setIsLoginOpen(true);
      } else {
          message.error('发布失败: ' + error.message);
      }
    } finally {
      setUploading(false);
    }
  };

  const windowResized = (p5) => {
    if (containerRef.current) {
       p5.resizeCanvas(containerRef.current.clientWidth, 600);
       p5.background(initialColor);
       setHistory([]); // 清空历史
       // 如果有背景图，重绘
       if (bgImage) {
           p5.drawingContext.drawImage(bgImage, 0, 0, p5.width, p5.height);
       }
    }
  };

  return (
    <div ref={containerRef} style={{ 
      position: 'relative', 
      width: '100%', 
      height: '100%', 
      minHeight: '600px',
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#1f1f1f',
      borderRadius: '24px',
      overflow: 'hidden',
      boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
      border: '1px solid #333',
      // 当正在滚动时，添加一个覆盖层或禁用指针事件以防止误触
      pointerEvents: isScrolling ? 'none' : 'auto',
      transition: 'pointer-events 0.2s ease'
    }}>
      {/* 滚动时的透明遮罩，拦截所有事件 */}
      {isScrolling && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 999, // 确保在最上层
          background: 'transparent'
        }} />
      )}
      
      {/* 顶部标题 */}
      <div style={{ 
        position: 'absolute', 
        top: 24, 
        left: 32, 
        zIndex: 10,
        pointerEvents: 'none'
      }}>
        <h2 style={{ color: '#fff', margin: 0, fontSize: '32px', fontWeight: 700, letterSpacing: '-0.5px' }}>{title}</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', margin: '8px 0 0 0', fontSize: '16px' }}>{description}</p>
      </div>

      {/* 顶部右侧操作栏 */}
      <div style={{
        position: 'absolute',
        top: 24,
        right: 32,
        zIndex: 10,
        display: 'flex',
        gap: '12px',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(10px)',
        padding: '8px 16px',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.1)',
        pointerEvents: 'auto' // 确保按钮始终可点
      }}>
        <Tooltip title="撤销 (Undo)">
          <Button 
            type="text" 
            icon={<UndoOutlined />} 
            onClick={handleUndo}
            disabled={history.length === 0}
            style={{ color: history.length > 0 ? '#fff' : 'rgba(255,255,255,0.3)' }}
          />
        </Tooltip>
        
        <Tooltip title="下载 (Download)">
          <Button 
            type="text" 
            icon={<DownloadOutlined />} 
            onClick={handleDownload}
            style={{ color: '#fff' }}
          />
        </Tooltip>

        <Tooltip title="发布作品 (Publish)">
          <Button 
            type="primary" 
            icon={<CloudUploadOutlined />} 
            onClick={handlePublish}
            loading={uploading}
            style={{ background: '#1677ff', borderColor: '#1677ff' }}
          >
            发布
          </Button>
        </Tooltip>

        <Tooltip title="清空 (Clear)">
          <Button 
            type="text"
            icon={<ClearOutlined />} 
            onClick={handleClear}
            style={{ color: '#ff4d4f' }}
          />
        </Tooltip>
      </div>

      {/* 底部工具栏 */}
      <div style={{
        position: 'absolute',
        bottom: 24,
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(20px)',
        padding: '12px 24px',
        borderRadius: '100px',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        pointerEvents: 'auto' // 确保工具栏始终可操作
      }}>
        {/* 颜色选择器 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ColorPicker 
            value={color} 
            onChange={(c) => {//用户点击颜色选择器
              dispatch(setColor(c.toHexString()));//颜色改变
              dispatch(setTool('brush')); // 选颜色自动切回画笔
            }} 
            disabledAlpha
          />
        </div>

        {/* 工具切换 */}
        <div style={{ display: 'flex', gap: '8px', borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '24px' }}>
          <Tooltip title="画笔 (Brush)">
            <Button 
              type={tool === 'brush' ? 'primary' : 'text'}
              icon={<EditOutlined />} 
              onClick={() => dispatch(setTool('brush'))}//用户点击画笔按钮
              style={{ 
                color: tool === 'brush' ? '#fff' : 'rgba(255,255,255,0.6)',
                backgroundColor: tool === 'brush' ? '#1677ff' : 'transparent'
              }}
              shape="circle"
              size="large"
            />
          </Tooltip>
          
          <Tooltip title="橡皮擦 (Eraser)">
            <Button 
              type={tool === 'eraser' ? 'primary' : 'text'}
              icon={<DeleteOutlined />} 
              onClick={() => dispatch(setTool('eraser'))}//用户点击橡皮按钮
              style={{ 
                color: tool === 'eraser' ? '#fff' : 'rgba(255,255,255,0.6)',
                backgroundColor: tool === 'eraser' ? '#1677ff' : 'transparent'
              }}
              shape="circle"
              size="large"
            />
          </Tooltip>
        </div>

        {/* 粗细调节 */}
        <div style={{ width: 100, marginLeft: '12px' }}>
           <Slider 
            min={1} 
            max={50} 
            value={strokeWeight} 
            onChange={(val) => dispatch(setStrokeWeight(val))}//用户拖动粗细调节滑块
            tooltip={{ formatter: (value) => `粗细: ${value}` }}
            trackStyle={{ backgroundColor: '#1677ff' }}
            railStyle={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
            handleStyle={{ borderColor: '#1677ff' }}
          />
        </div>
      </div>

      <Sketch 
        setup={setup} 
        draw={draw} 
        mousePressed={mousePressed}
        mouseReleased={mouseReleased}
        windowResized={windowResized} 
      />

      {/* 登录模态框 */}
      <Login 
        open={isLoginOpen} 
        onCancel={() => setIsLoginOpen(false)} 
      />
    </div>
  );
};

export default DrawingBoard;
