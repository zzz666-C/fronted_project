import React, { memo } from 'react';
import { Card, Typography, Tag, Button, Space, Image } from 'antd';
import { Link } from 'react-router-dom';

const { Meta } = Card;
const { Title, Text } = Typography;

// 接收 props: id, tag, title, desc, price, image, chip, colors
const ProductCard = memo(({ id, tag, title, desc, price, image, chip, colors }) => (
  <Card
    hoverable
    style={{ 
      width: '100%', 
      height: '100%',
      borderRadius: '18px',
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      border: 'none',
      display: 'flex',
      flexDirection: 'column',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', // 添加过渡动画
      cursor: 'pointer', // 鼠标指针
    }}
    // 添加悬停效果样式 (注意：内联 style 无法直接写 :hover，通常通过 Card 的 hoverable 属性实现阴影变化，
    // 但如果需要位移，最好配合 CSS 类。这里简单起见，Card 的 hoverable 已经提供了阴影。
    // 若要位移，建议在外层 div 处理或使用 styled-components。
    // 鉴于这是一个纯 React 组件，且 Antd Card hoverable 默认只有阴影，
    // 我们可以通过 transform 实现简单的上浮。)
    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
    
    styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', padding: '24px' } }}
    cover={
      <div style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
        <Image
          alt={title}
          src={image}
          preview={false}
          width={180}
          placeholder={<div style={{ width: 180, height: 180, background: '#f5f5f5' }} />}
        />
      </div>
    }
  >
    {/* 1. 标签区 */}
      <div style={{ height: '28px', marginBottom: '8px' }}>
        {tag && (
          <Tag color="orange" style={{ borderRadius: '12px' }} variant="filled">
            {tag}
          </Tag>
        )}
      </div>

    {/* 2. 标题区 */}
    <Title level={3} style={{ margin: '0 0 4px 0', fontSize: '24px' }}>
      {title}
    </Title>

    {/* 3. 描述区 */}
    <Text type="secondary" style={{ fontSize: '14px', marginBottom: '4px', display: 'block' }}>
      {desc}
    </Text>
    
    {/* 4. 价格区 */}
    <Text strong style={{ fontSize: '14px', marginBottom: '20px', display: 'block' }}>
      {price}
    </Text>

    {/* 5. 按钮区 */}
    <Space style={{ marginBottom: 'auto' }}> {/* 使用 auto 将下方内容推到底部 */}
      <Button type="primary" shape="round" size="small">购买</Button>
      <Link to={`/product/${id}`}>
        <Button type="link" size="small">进一步了解 &gt;</Button>
      </Link>
    </Space>

    {/* 6. 底部颜色与芯片信息 */}
    <div style={{ marginTop: '20px' }}>
      {colors && (
        <Space size={8} style={{ marginBottom: '16px', justifyContent: 'center', display: 'flex' }}>
          {colors.map((color, index) => (
            <div
              key={index}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: color,
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }}
            />
          ))}
        </Space>
      )}
      <Text type="secondary" style={{ fontSize: '12px' }}>{chip}</Text>
    </div>
  </Card>
));

export default ProductCard;
