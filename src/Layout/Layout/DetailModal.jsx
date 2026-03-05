import React from 'react';
import { Modal, Typography, Image, Button } from 'antd';

const { Title, Paragraph } = Typography;

/**
 * DetailModal - 产品详情模态框
 * @param {boolean} open - 是否显示
 * @param {object} product - 当前展示的产品对象
 * @param {function} onCancel - 关闭回调
 */
const DetailModal = ({ open, product, onCancel }) => {
  if (!product) return null;

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null} // 隐藏默认底部按钮
      width={800}
      centered
      destroyOnHidden
    >
      <div style={{ display: 'flex', gap: '40px', padding: '20px' }}>
        {/* 左侧图片 */}
        <div style={{ textAlign: 'center', background: '#f5f5f7', borderRadius: '12px', padding: '40px' }}>
          <Image
            src={product.image}
            alt={product.title}
            height={300}
            style={{ objectFit: 'contain' }}
            preview={false}
          />
        </div>

        {/* 信息展示区 */}
        <div>
          <Title level={2}>{product.title}</Title>
          <Paragraph type="secondary" style={{ fontSize: '16px' }}>
            {product.desc}
          </Paragraph>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '20px' }}>
            <Title level={3} style={{ margin: 0 }}>{product.price}</Title>
            <span style={{ fontSize: '14px', background: '#f0f0f0', padding: '4px 8px', borderRadius: '4px' }}>
              {product.chip}
            </span>
          </div>

          <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <Button size="large" onClick={onCancel}>
              关闭
            </Button>
            <Button type="primary" size="large">
              立即购买
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DetailModal;
