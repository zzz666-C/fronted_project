import React from 'react';
import { Spin } from 'antd';

const PageLoading = () => (
  <div style={{ 
    paddingTop: 100, 
    textAlign: 'center', 
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }}>
    <Spin size="large" description="加载中..." />
  </div>
);

export default PageLoading;