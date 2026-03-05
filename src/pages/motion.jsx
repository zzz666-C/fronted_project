import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Card, Button, Typography, Row, Col } from 'antd';
import { CodeOutlined } from '@ant-design/icons';
import CodeModal from '../Layout/Layout/CodeModal';

const { Title } = Typography;

const MotionDemo = () => {
  // Modal State
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCode, setCurrentCode] = useState('');
  const [currentTitle, setCurrentTitle] = useState('');

  const showCode = (title, code) => {
    setCurrentTitle(title);
    setCurrentCode(code);
    setCodeModalOpen(true);
  };

  // 1. Basics: Simple animations
  const [isVisible, setIsVisible] = useState(true);
  const basicsCode = `
<AnimatePresence>
  {isVisible && (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5 }}
      style={{ width: 80, height: 80, background: '#ff0055', borderRadius: 20 }}
    />
  )}
</AnimatePresence>
`;

  // 2. Buttons: Hover and Tap
  const buttonsCode = `
<motion.button
  whileHover={{ scale: 1.1, backgroundColor: "#0099ff", color: "#fff" }}
  whileTap={{ scale: 0.9 }}
  style={{...}}
>
  Click Me
</motion.button>
`;

  // 3. Carousel (Simplified)
  const [carouselIndex, setCarouselIndex] = useState(0);
  const colors = ["#ff0055", "#0099ff", "#22cc88", "#ffaa00"];
  const carouselCode = `
<AnimatePresence mode="wait">
  <motion.div
    key={carouselIndex}
    initial={{ x: 100, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: -100, opacity: 0 }}
    transition={{ duration: 0.3 }}
    style={{...}}
    onClick={() => setCarouselIndex(carouselIndex + 1)}
  />
</AnimatePresence>
`;

  // 4. Cursor (Simulated with div)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [0, 200], [20, -20]);
  const rotateY = useTransform(x, [0, 200], [-20, 20]);
  const cursorCode = `
const x = useMotionValue(0);
const y = useMotionValue(0);
const rotateX = useTransform(y, [0, 200], [20, -20]);
const rotateY = useTransform(x, [0, 200], [-20, 20]);

<div onMouseMove={(e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  x.set(e.clientX - rect.left);
  y.set(e.clientY - rect.top);
}}>
  <motion.div style={{ rotateX, rotateY }} />
</div>
`;

  // 5. Dialog / Modal (Using AnimatePresence)
  const [showModal, setShowModal] = useState(false);
  const dialogCode = `
<AnimatePresence>
  {showModal && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{...overlayStyle}}
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
      >
        Content
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
`;

  // 6. Forms & Input: Shake on error (Simulated)
  const [isError, setIsError] = useState(false);
  const formCode = `
<motion.div
  animate={isError ? { x: [-10, 10, -10, 10, 0] } : {}}
  transition={{ duration: 0.4 }}
>
   <input />
</motion.div>
`;

  // 7. Interactions: Drag
  const dragCode = `
<motion.div
  drag
  dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
  style={{...}}
/>
`;

  // 8. Layout Animations: Shared Layout
  const [selectedId, setSelectedId] = useState(null);
  const items = [1, 2, 3];
  const layoutCode = `
{items.map(item => (
  <motion.div
    key={item}
    layoutId={item}
    onClick={() => setSelectedId(selectedId === item ? null : item)}
    style={{
      width: selectedId === item ? 80 : 40,
      height: selectedId === item ? 80 : 40,
      background: selectedId === item ? "#ff0055" : "#ccc",
    }}
    layout 
  />
))}
`;

  // 9. Lists: Staggered animation
  const listVariants = {
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    hidden: { opacity: 0 },
  };
  const itemVariants = {
    visible: { opacity: 1, y: 0 },
    hidden: { opacity: 0, y: 20 },
  };
  const listCode = `
const listVariants = {
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  hidden: { opacity: 0 },
};
const itemVariants = {
  visible: { opacity: 1, y: 0 },
  hidden: { opacity: 0, y: 20 },
};

<motion.ul
  initial="hidden"
  whileInView="visible"
  variants={listVariants}
>
  <motion.li variants={itemVariants} />
</motion.ul>
`;

  // 10. Loading: Spinner
  const loadingCode = `
<motion.div
  animate={{ rotate: 360 }}
  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
  style={{...}}
/>
`;

  // 11. Scroll: Scroll-triggered (Using whileInView)
  const scrollCode = `
<motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: false }}
>
  I appear!
</motion.div>
`;

  // 12. Text: Typewriter effect
  const text = "Hello GenArt Studio";
  const textCode = `
<motion.h2>
  {text.split("").map((char, index) => (
    <motion.span
      key={index}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.1 }}
    >
      {char}
    </motion.span>
  ))}
</motion.h2>
`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemCardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}
    >
      <Title level={1} style={{ textAlign: 'center', marginBottom: 20 }}>Framer Motion 动画示例</Title>
      
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <Typography.Paragraph copyable={{ text: 'npm install motion' }}>
          <code style={{ background: '#f5f5f5', padding: '5px 10px', borderRadius: '4px', fontSize: '16px' }}>
            npm install motion
          </code>
        </Typography.Paragraph>
      </div>

      <Row gutter={[24, 24]}>
        
        {/* 1. Basics */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="1. 基础动画 (透明度 & 缩放)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("基础动画", basicsCode)}>源码</Button>}>
              <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                <AnimatePresence>
                  {isVisible && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      style={{ width: 80, height: 80, background: '#ff0055', borderRadius: 20 }}
                    />
                  )}
                </AnimatePresence>
                <Button style={{ marginTop: 20 }} onClick={() => setIsVisible(!isVisible)}>切换状态</Button>
              </div>
            </Card>
          </motion.div>
        </Col>

        {/* 2. Buttons */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="2. 按钮交互 (悬停 & 点击)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("按钮交互", buttonsCode)}>源码</Button>}>
              <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <motion.button
                  whileHover={{ scale: 1.1, backgroundColor: "#0099ff", color: "#fff" }}
                  whileTap={{ scale: 0.9 }}
                  style={{ 
                    padding: "10px 20px", 
                    borderRadius: "8px", 
                    border: "none", 
                    background: "#eee",
                    cursor: "pointer",
                    fontSize: "16px"
                  }}
                >
                  点击我
                </motion.button>
              </div>
            </Card>
          </motion.div>
        </Col>

        {/* 3. Carousel */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="3. 轮播切换 (AnimatePresence)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("轮播切换", carouselCode)}>源码</Button>}>
              <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={carouselIndex}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ 
                      width: 100, 
                      height: 100, 
                      background: colors[carouselIndex % colors.length], 
                      borderRadius: 20,
                      position: 'absolute'
                    }}
                    onClick={() => setCarouselIndex(carouselIndex + 1)}
                  />
                </AnimatePresence>
              </div>
              <div style={{textAlign: 'center', marginTop: 10}}>点击方块切换</div>
            </Card>
          </motion.div>
        </Col>

        {/* 4. Cursor / 3D Card */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="4. 3D 卡片 (鼠标视差)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("3D 卡片", cursorCode)}>源码</Button>}>
               <div 
                 style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', perspective: 800 }}
                 onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    x.set(e.clientX - rect.left);
                    y.set(e.clientY - rect.top);
                 }}
                 onMouseLeave={() => { x.set(100); y.set(100); }}
               >
                <motion.div
                  style={{
                    width: 100,
                    height: 100,
                    background: "#fff",
                    borderRadius: 20,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                    rotateX: rotateX,
                    rotateY: rotateY,
                    cursor: "grab",
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  悬停
                </motion.div>
               </div>
            </Card>
          </motion.div>
        </Col>

        {/* 5. Dialog */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="5. 模态框 (遮罩层)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("模态框", dialogCode)}>源码</Button>}>
              <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Button onClick={() => setShowModal(true)}>打开模态框</Button>
                <AnimatePresence>
                  {showModal && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1000
                      }}
                      onClick={() => setShowModal(false)}
                    >
                      <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 50, opacity: 0 }}
                        style={{ background: '#fff', padding: 20, borderRadius: 10 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <h3>你好!</h3>
                        <p>点击外部关闭。</p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Card>
          </motion.div>
        </Col>

        {/* 6. Forms & Input */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="6. 抖动动画 (关键帧)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("抖动动画", formCode)}>源码</Button>}>
               <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                  <motion.div
                    animate={isError ? { x: [-10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.4 }}
                    style={{ marginBottom: 10 }}
                  >
                     <input style={{ padding: 8, borderRadius: 4, border: `1px solid ${isError ? 'red' : '#ccc'}` }} placeholder="输入一些内容" />
                  </motion.div>
                  <Button danger onClick={() => setIsError(!isError)}>触发错误</Button>
               </div>
            </Card>
          </motion.div>
        </Col>

        {/* 7. Interactions (Drag) */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="7. 拖拽交互 (约束)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("拖拽交互", dragCode)}>源码</Button>}>
              <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
                <motion.div
                  drag
                  dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
                  style={{
                    width: 60,
                    height: 60,
                    background: "#9933ff",
                    borderRadius: 15,
                    cursor: "grab"
                  }}
                />
              </div>
              <div style={{textAlign: 'center'}}>拖动我</div>
            </Card>
          </motion.div>
        </Col>

        {/* 8. Layout Animations */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="8. 布局动画 (自动过渡)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("布局动画", layoutCode)}>源码</Button>}>
              <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
                {items.map(item => (
                  <motion.div
                    key={item}
                    layoutId={item}
                    onClick={() => setSelectedId(selectedId === item ? null : item)}
                    style={{
                      width: selectedId === item ? 80 : 40,
                      height: selectedId === item ? 80 : 40,
                      background: selectedId === item ? "#ff0055" : "#ccc",
                      borderRadius: 10,
                      cursor: "pointer"
                    }}
                    layout // This prop enables automatic layout animation
                  />
                ))}
              </div>
            </Card>
          </motion.div>
        </Col>

        {/* 9. Lists */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="9. 列表交错 (Stagger)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("列表交错", listCode)}>源码</Button>}>
               <motion.ul
                 initial="hidden"
                 whileInView="visible" // Animate when scrolled into view
                 variants={listVariants}
                 style={{ listStyle: 'none', padding: 0, height: 150, overflow: 'auto' }}
               >
                  {[1, 2, 3, 4, 5].map(i => (
                    <motion.li key={i} variants={itemVariants} style={{ background: '#eee', margin: '5px 0', padding: 10, borderRadius: 5 }}>
                      项目 {i}
                    </motion.li>
                  ))}
               </motion.ul>
            </Card>
          </motion.div>
        </Col>

        {/* 10. Loading */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="10. 加载动画 (无限旋转)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("加载动画", loadingCode)}>源码</Button>}>
               <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                 <motion.div
                   animate={{ rotate: 360 }}
                   transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                   style={{
                     width: 50,
                     height: 50,
                     border: "5px solid #eee",
                     borderTop: "5px solid #0099ff",
                     borderRadius: "50%"
                   }}
                 />
               </div>
            </Card>
          </motion.div>
        </Col>

        {/* 11. Scroll */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="11. 滚动触发 (Viewport)" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("滚动触发", scrollCode)}>源码</Button>}>
               <div style={{ height: 150, overflowY: 'scroll', border: '1px solid #eee' }}>
                  <div style={{ height: 200, padding: 20 }}>向下滚动...</div>
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false }}
                    style={{ padding: 20, background: '#ccff00' }}
                  >
                    我出现了!
                  </motion.div>
                  <div style={{ height: 200 }} />
               </div>
            </Card>
          </motion.div>
        </Col>

        {/* 12. Text */}
        <Col span={8}>
          <motion.div variants={itemCardVariants}>
            <Card title="12. 打字机效果" extra={<Button icon={<CodeOutlined />} onClick={() => showCode("打字机效果", textCode)}>源码</Button>}>
               <div style={{ height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                 <motion.h2>
                   {text.split("").map((char, index) => (
                     <motion.span
                       key={index}
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       transition={{ delay: index * 0.1 }}
                     >
                       {char}
                     </motion.span>
                   ))}
                 </motion.h2>
               </div>
            </Card>
          </motion.div>
        </Col>

      </Row>

      <CodeModal 
        open={codeModalOpen} 
        onCancel={() => setCodeModalOpen(false)} 
        title={`源代码: ${currentTitle}`} 
        code={currentCode} 
      />
    </motion.div>
  );
};

export default MotionDemo;