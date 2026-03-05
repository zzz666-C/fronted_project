import React from 'react';
import { Modal, Button } from 'antd';
import { CopyOutlined } from '@ant-design/icons';

const CodeModal = ({ open, onCancel, title, code }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    // You might want to show a success message here
  };

  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      footer={null}
      width={800}
      centered
    >
      <div style={{ position: 'relative', marginTop: 16 }}>
        <Button 
          icon={<CopyOutlined />} 
          size="small" 
          style={{ position: 'absolute', right: 8, top: 8, zIndex: 10 }}
          onClick={handleCopy}
        >
          Copy
        </Button>
        <pre style={{ 
          background: '#f5f5f5', 
          padding: '20px', 
          borderRadius: '8px', 
          overflowX: 'auto',
          maxHeight: '600px',
          fontSize: '14px',
          fontFamily: 'Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace'
        }}>
          <code>{code}</code>
        </pre>
      </div>
    </Modal>
  );
};

export default CodeModal;