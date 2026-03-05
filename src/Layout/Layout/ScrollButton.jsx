import React, { memo } from 'react';
import { Button } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

/**
 * ScrollButton - 滚动控制按钮
 * @param {string} direction - 'left' | 'right'
 * @param {function} onClick - 点击事件处理函数
 * @param {boolean} disabled - 是否禁用
 */
const ScrollButton = memo(({ direction, onClick, disabled }) => {
  if (disabled) return null;

  const isLeft = direction === 'left';
  
  return (
    <Button
      shape="circle"
      icon={isLeft ? <LeftOutlined /> : <RightOutlined />}
      onClick={onClick}
      disabled={disabled}
      style={{
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        [isLeft ? 'left' : 'right']: '-20px', // 悬浮在容器两侧
        zIndex: 10,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        border: 'none',
        backgroundColor: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(4px)',
      }}
      size="large"
    />
  );
});

export default ScrollButton;
