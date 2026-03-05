import React, { useState } from 'react';
import CustomCollapse from '../Layout/Layout/CustomCollapse';
import { Card, Typography, Empty } from 'antd';
import { motion, AnimatePresence } from 'framer-motion';

// 导入本地图片
import nft1 from '../assets/img/nft-image-1.png';
import nft2 from '../assets/img/nft-image-2.png';
import nft3 from '../assets/img/nft-image-3.png';

const { Title } = Typography;

const CollapsePage = () => {
  const [activeKey, setActiveKey] = useState(['1']);
  // 新增状态，用于记录最后一次展开的面板 Key，初始化为默认展开项
  const [displayKey, setDisplayKey] = useState('1');

  const items = [
    {
      key: '1',
      label: '算法与艺术',
      children: '代码是画笔，屏幕是画布。通过算法的随机性与确定性，创造出独一无二的数字艺术作品，不再是被动的观看者。调整参数，实时渲染，您就是这幅生成式艺术作品的共同创作者，每一幅生成的作品都是唯一的。将您的创意灵感保存下来，建立属于您的数字艺术画廊。',
      image: nft1, 
    },
    {
      key: '2',
      label: '交互与生成',
      children: '不再是被动的观看者。调整参数，实时渲染，您就是这幅生成式艺术作品的共同创作者，代码是画笔，屏幕是画布。通过算法的随机性与确定性，创造出独一无二的数字艺术作品，不再是被动的观看者，每一幅生成的作品都是唯一的。将您的创意灵感保存下来，建立属于您的数字艺术画廊。',
      image: nft2, 
    },
    {
      key: '3',
      label: '收藏与分享',
      children: '每一幅生成的作品都是唯一的。将您的创意灵感保存下来，建立属于您的数字艺术画廊，代码是画笔，屏幕是画布。通过算法的随机性与确定性，创造出独一无二的数字艺术作品，不再是被动的观看者。调整参数，实时渲染，您就是这幅生成式艺术作品的共同创作者，',
      image: nft3, 
    },
  ];

  const handleChange = (key) => {
    setActiveKey(key);
    
    // 如果有面板展开（key 存在且非空），更新 displayKey
    // 这样当所有面板收起时，displayKey 仍保持为最后一次展开的值
    const currentKey = Array.isArray(key) ? key[0] : key;
    if (currentKey) {
      setDisplayKey(currentKey);
    }
  };

  // 根据 displayKey 查找当前应该显示的图片
  const activeItem = items.find(item => item.key === displayKey);

  return (
    <div style={{ padding: '50px', maxWidth: '1200px', margin: '0 auto' }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Title level={2} style={{ textAlign: 'center', marginBottom: '50px' }}>GenArt 生态</Title>
      </motion.div>
      
      <div style={{ display: 'flex', gap: '60px', alignItems: 'flex-start' }}>
        {/* Left Side: Collapse Panel */}
        <div style={{ flex: 1 }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CustomCollapse 
              items={items} 
              activeKey={activeKey} 
              onChange={handleChange} 
            />
          </motion.div>
        </div>

        {/* Right Side: Image Display */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <AnimatePresence mode="wait">
            {activeItem ? (
              <motion.img 
                key={activeItem.key}
                src={activeItem.image} 
                alt={activeItem.label} 
                initial={{ opacity: 0, scale: 0.9, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: 50 }}
                transition={{ duration: 0.4 }}
                style={{ 
                  width: '100%', 
                  maxWidth: '500px', 
                  height: 'auto', 
                  borderRadius: '20px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                }} 
              />
            ) : (
              <div style={{ 
                width: '100%', 
                height: '400px', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                background: '#f5f5f5',
                borderRadius: '20px'
              }}>
                <Empty description="请选择左侧项目" />
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default CollapsePage;
