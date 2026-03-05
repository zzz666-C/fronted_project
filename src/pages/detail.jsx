import React, { useState, useRef, useEffect } from 'react';
import { Typography } from 'antd';
import { useLocation } from 'react-router-dom';
import ScrollButton from '../Layout/Layout/ScrollButton';
import DrawingBoard from '../components/DrawingBoard';
import { motion } from 'framer-motion';

const { Title, Paragraph } = Typography;

// 画板配置数据
const boardList = [
  {
    id: 1,
    title: '自由创作区',
    description: '在这里释放你的创意灵感，随意涂鸦。',
    initialColor: '#141414',
  },
  {
    id: 2,
    title: '灵感草稿本',
    description: '记录稍纵即逝的想法，构建原型。',
    initialColor: '#000000',
  },
  {
    id: 3,
    title: '色彩实验室',
    description: '探索色彩的无限可能。',
    initialColor: '#1f1f1f',
  },
];

const Detail = () => {
  const scrollContainerRef = useRef(null);//获取滚动信息
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false); // 新增滚动状态
  const location = useLocation();//获取路由参数
  const scrollTimeoutRef = useRef(null);
  
  // 获取之前画作的参数
  const { restoreImage, restoreParams } = location.state || {};

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const checkScrollButtons = () => {
        const { scrollLeft, scrollWidth, clientWidth } = container;
        // 容错处理，避免精度问题
        setShowLeftBtn(scrollLeft > 10);
        setShowRightBtn(scrollLeft < scrollWidth - clientWidth - 10);
      };

      // 监听滚动事件，设置滚动状态
      const handleScrollEvent = () => {
        setIsScrolling(true);
        checkScrollButtons();
        
        // 防抖：停止滚动 150ms 后重置状态
        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }
        scrollTimeoutRef.current = setTimeout(() => {
            setIsScrolling(false);
        }, 150);
      };

      container.addEventListener('scroll', handleScrollEvent);
      // 监听窗口大小变化以更新按钮状态
      window.addEventListener('resize', checkScrollButtons);
      checkScrollButtons();

      return () => {
        // 组件卸载时移除事件监听
        container.removeEventListener('scroll', handleScrollEvent);
        window.removeEventListener('resize', checkScrollButtons);
        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }
      };
    }
  }, []);

  //点击滚动按钮，代码立马执行 setIsScrolling(true)
  const handleScroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      setIsScrolling(true); // 按钮触发滚动也设置状态
      // 滚动一个屏幕的宽度
      const scrollAmount = container.clientWidth;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div style={{ 
      padding: '40px 0', 
      maxWidth: '100%', 
      overflow: 'hidden',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Title level={2} style={{ fontSize: '48px', fontWeight: 600, margin: 0 }}>
            沉浸式创作空间
          </Title>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <Paragraph style={{ fontSize: '18px', color: '#666', marginTop: '16px' }}>
            左右滑动切换不同主题画板，开始你的数字艺术之旅。
          </Paragraph>
        </motion.div>
      </div>

      <div style={{ position: 'relative', width: '100%', height: '600px' }}>
        
        {showLeftBtn && (
          <div style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', zIndex: 100 }}>
             <ScrollButton 
              direction="left" 
              onClick={() => handleScroll('left')} 
            />
          </div>
        )}

        <div 
          ref={scrollContainerRef}
          style={{ 
            display: 'flex', 
            overflowX: 'auto', 
            scrollSnapType: 'x mandatory', // 启用滚动捕捉
            width: '100%',
            height: '100%',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
          className="hide-scrollbar"
        >
          <style>{`
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {boardList.map((board, index) => (
            <div 
              key={board.id}
              style={{ 
                flex: '0 0 100%', // 每个画板占据 100% 宽度
                minWidth: '100%',
                scrollSnapAlign: 'center', // 滚动停止时对齐中心
                padding: '0 40px', // 两侧留白
                display: 'flex',
                justifyContent: 'center'
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 * index, duration: 0.6 }}
                style={{ width: '100%', height: '100%', maxWidth: '1200px' }}
              >
                <DrawingBoard 
                  id={board.id} // 传递唯一ID用于区分草稿
                  title={board.title}
                  description={board.description}
                  initialColor={board.initialColor}
                  // 只有第一个画板（自由创作区）接收 restoreImage
                  restoreImage={board.id === 1 ? restoreImage : null}
                  restoreParams={board.id === 1 ? restoreParams : null}
                  // 传递滚动状态
                  isScrolling={isScrolling}
                />
              </motion.div>
            </div>
          ))}
        </div>

        {showRightBtn && (
          <div style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', zIndex: 100 }}>
            <ScrollButton 
              direction="right" 
              onClick={() => handleScroll('right')} 
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Detail;
