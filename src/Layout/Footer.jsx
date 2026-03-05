import React from 'react';
import { Layout } from 'antd';

const { Footer } = Layout;

const AppFooter = () => {
  return (
    <Footer style={{ textAlign: 'center' }}>
      Study Frontend ©{new Date().getFullYear()} Created with Ant Design
    </Footer>
  );
};

export default AppFooter;
