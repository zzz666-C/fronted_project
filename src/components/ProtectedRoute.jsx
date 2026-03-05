import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { App } from 'antd';

//这是一个权限守卫组件，用于包裹需要登录才能访问的路由。
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();
  const { message } = App.useApp();

  if (!isAuthenticated) {
    message.warning('请先登录');
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
};

export default ProtectedRoute;
