import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Slider, Button, Card, Descriptions, message, ColorPicker, Row, Col, Space } from 'antd';
import { SaveOutlined, UndoOutlined } from '@ant-design/icons';
import { artworkService, authService } from '../services/api';
import { supabase } from '../services/supabase';
import Login from './login'; // 引入 Login 组件

// 导入算法组件
import { FlowField, defaultFlowFieldParams, FlowFieldControls } from './algos/FlowField';
import { FractalTree, defaultFractalTreeParams, FractalTreeControls } from './algos/FractalTree';
import { GameOfLife, defaultGameOfLifeParams, GameOfLifeControls } from './algos/GameOfLife';
import { WaveInterference, defaultWaveInterferenceParams, WaveInterferenceControls } from './algos/WaveInterference';
import { Phyllotaxis, defaultPhyllotaxisParams, PhyllotaxisControls } from './algos/Phyllotaxis';
import { ReactionDiffusion, defaultReactionDiffusionParams, ReactionDiffusionControls } from './algos/ReactionDiffusion';

// 算法映射配置
const algoMap = {
  1: {
    name: '粒子流场 (Flow Field)',
    component: FlowField,
    defaultParams: defaultFlowFieldParams,
    controls: FlowFieldControls,
    type: 'flow_field'
  },
  2: {
    name: '递归分形树 (Fractal Tree)',
    component: FractalTree,
    defaultParams: defaultFractalTreeParams,
    controls: FractalTreeControls,
    type: 'fractal_tree'
  },
  3: {
    name: '康威生命游戏 (Game of Life)',
    component: GameOfLife,
    defaultParams: defaultGameOfLifeParams,
    controls: GameOfLifeControls, // 简单控制
    type: 'game_of_life'
  },
  4: {
    name: '波纹干扰 (Wave Interference)',
    component: WaveInterference,
    defaultParams: defaultWaveInterferenceParams,
    controls: WaveInterferenceControls, // 简单控制
    type: 'wave_interference'
  },
  5: {
    name: '叶序生成 (Phyllotaxis)',
    component: Phyllotaxis,
    defaultParams: defaultPhyllotaxisParams,
    controls: PhyllotaxisControls,
    type: 'phyllotaxis'
  },
  6: {
    name: '反应扩散 (Reaction Diffusion)',
    component: ReactionDiffusion,
    defaultParams: defaultReactionDiffusionParams,
    controls: ReactionDiffusionControls,
    type: 'reaction_diffusion'
  }
};

//组件内部状态与引用初始化
const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const p5Ref = useRef(null);

  // 根据 ID 找到对应的算法配置，并取出具体的组件类。如果 ID 不存在，默认展示第一个算法。
  const currentAlgo = algoMap[id] || algoMap[1];
  const AlgoComponent = currentAlgo.component;

  /*
params：当前画布的参数，改变它会触发画布重绘。
loading：保存按钮的加载状态。
isLoginOpen：控制登录弹窗的显示与隐藏。*/
  const [params, setParams] = useState(currentAlgo.defaultParams);
  const [loading, setLoading] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false); // 登录模态框状态

  /*副作用处理。当页面加载或 URL 变化时，检查是否有“Remix 参数”传入。如果有，
  就加载这些参数（实现“再创作”功能）；否则，重置为当前算法的默认参数。*/
  useEffect(() => {
    if (location.state && location.state.remixParams) {
      setParams(location.state.remixParams);
      message.info('已加载作品参数，开始 Remix 吧！');
    } else {
      // 切换算法时重置参数
      setParams(currentAlgo.defaultParams);
    }
  }, [id, location.state]);

  //定义一个回调函数，用于接收子组件传回来的 p5 实例，并保存到 p5Ref 中。这是 React 子传父通信的常见方式。
  const setP5Instance = (p5) => {
    p5Ref.current = p5;
  };

  //处理保存按钮点击事件的第一步——鉴权。如果用户未登录，弹出提示并打开登录框，阻止后续操作。
  const handleSave = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      message.warning('请先登录后保存作品');
      setIsLoginOpen(true); // 打开登录模态框而不是跳转
      return;
    }

    setLoading(true);
    try {
      // 1. 获取用户信息
      const profileData = await authService.getProfile(token);
      const userId = profileData.user.id;

      // 2. 获取 Canvas 截图
      if (!p5Ref.current) throw new Error('Canvas not ready');
      const canvas = p5Ref.current.canvas;
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Failed to generate image');

      // 3. 上传到 Supabase
      const fileName = `${userId}/${Date.now()}.png`;
      const { error: uploadError } = await supabase.storage
        .from('artwork-images')
        .upload(fileName, blob, { cacheControl: '3600', upsert: false });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('artwork-images')
        .getPublicUrl(fileName);

      // 4. 保存作品信息
      await artworkService.createArtwork(token, {//调用创建作品的服务
        algo_type: currentAlgo.type,
        params: params,
        image_url: publicUrl, 
      });
      
      message.success('作品保存成功！');
      navigate('/user/profile');
    } catch (error) {
      console.error('Save error:', error);
      message.error('保存失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRandomize = () => {
    // 简单的随机化逻辑：在默认值基础上波动
    const newParams = { ...params };
    Object.keys(newParams).forEach(key => {
      if (typeof newParams[key] === 'number') {
        // 随机波动 +/- 20%
        newParams[key] = newParams[key] * (0.8 + Math.random() * 0.4);
      }
      if (key === 'color') {
        newParams[key] = '#' + Math.floor(Math.random()*16777215).toString(16);
      }
    });
    setParams(newParams);
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 20px' }}>
      <Row gutter={40}>
        {/* 左侧：画布 */}
        <Col xs={24} md={14}>
          <div style={{ 
            border: '1px solid #333', 
            borderRadius: 8, 
            overflow: 'hidden',
            boxShadow: '0 0 20px rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            background: '#000',
            minHeight: '600px'
          }}>
            <AlgoComponent params={params} setP5Instance={setP5Instance} />
          </div>
        </Col>

        {/* 右侧：控制台 */}
        <Col xs={24} md={10}>
          <Card title={`创作工坊 - ${currentAlgo.name}`} bordered={false}>
            <Descriptions column={1} style={{ marginBottom: 20 }}>
              <Descriptions.Item>
                通过调节下方参数，创造属于你独一无二的数字艺术。
              </Descriptions.Item>
            </Descriptions>

            {/* 动态生成滑块控件 */}
            {currentAlgo.controls && currentAlgo.controls.map(control => (
              <div key={control.key} style={{ marginBottom: 20 }}>
                <span>{control.label}: {typeof params[control.key] === 'number' ? params[control.key].toFixed(2) : params[control.key]}</span>
                <Slider 
                  min={control.min} max={control.max} step={control.step || 1}
                  value={params[control.key]} 
                  onChange={(v) => setParams({...params, [control.key]: v})} 
                />
              </div>
            ))}

            <div style={{ marginBottom: 30 }}>
              <span style={{ marginRight: 10 }}>主色调:</span>
              <ColorPicker 
                value={params.color} 
                onChange={(c) => setParams({...params, color: c.toHexString()})} 
                showText
              />
            </div>

            <Space size="middle" style={{ width: '100%' }}>
              <Button 
                type="default" 
                icon={<UndoOutlined />} 
                onClick={handleRandomize}
                block
              >
                随机变异
              </Button>
              <Button 
                type="primary" 
                icon={<SaveOutlined />} 
                onClick={handleSave} 
                loading={loading}
                block
                style={{ background: '#fff', color: '#000', borderColor: '#333' }}
              >
                保存作品
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* 登录模态框 */}
      <Login 
        open={isLoginOpen} 
        onCancel={() => setIsLoginOpen(false)} 
      />
    </div>
  );
};

export default ProductDetail;