import React from 'react';
import { Navigate } from 'react-router-dom';
import ProductSection from '../pages/ProductSection';
import ProductDetail from '../pages/ProductDetail';
import NotFound from '../pages/NotFound';
import CollapsePage from '../pages/collapse';
import DetailPage from '../pages/detail';
import Login from '../pages/login';
import UserLayout from '../Layout/UserLayout';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import MotionDemo from '../pages/motion';
import ProtectedRoute from '../components/ProtectedRoute'; // Import ProtectedRoute

//路由配置表，定义了应用的 URL 路径与页面组件的映射关系。
const routes = [
  {
    path: '/',
    element: <ProductSection />,
  },
  {
    path: '/product/:id',
    element: <ProductDetail />,
  },
  {
    path: '/collapse',
    element: <CollapsePage />,
  },
  {
    path: '/detail',
    element: <DetailPage />,
  },
  {
    path: '/motion',
    element: <MotionDemo />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/user',
    element: (
      <ProtectedRoute>
        <UserLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '', element: <Navigate to="profile" replace /> },
      { path: 'profile', element: <Profile /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;