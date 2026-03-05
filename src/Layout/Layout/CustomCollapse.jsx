import React from 'react';
import { Collapse, theme } from 'antd';
import { CaretRightOutlined } from '@ant-design/icons';

const CustomCollapse = ({ items, onChange, activeKey }) => {
  const { token } = theme.useToken();

  const panelStyle = {
    marginBottom: 24,
    background: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: 'none',
  };

  return (
    <Collapse
      accordion
      activeKey={activeKey}
      onChange={onChange}
      expandIconPosition="end"
      bordered={false}
      style={{ background: 'transparent' }}
      items={items.map((item) => ({
        key: item.key,
        label: <span style={{ fontSize: '24px', fontWeight: 500 }}>{item.label}</span>,
        children: <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6' }}>{item.children}</p>,
        style: {
          borderBottom: '1px solid #f0f0f0',
          padding: '12px 0',
        },
      }))}
    />
  );
};

export default CustomCollapse;
