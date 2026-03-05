import React, { useState, useEffect } from 'react';
import { LaptopOutlined, TabletOutlined, MobileOutlined, UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import Login from '../pages/login';
import { Breadcrumb, Layout, Menu, theme, Button, App } from 'antd'; // 引入 App
const { Header, Content, Footer } = Layout;

const items = [
  {
    key: 'home',
    label: '首页',
  },
  {
    key: 'motion',
    label: '动画效果',
  },
  {
    key: 'detail',
    label: '了解更多',
  },
  {
    key: 'faq',
    label: '常见问题',
  },
];
 const AppHeader = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.auth);//Selector 感知变化
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { message } = App.useApp(); // 使用 useApp hook

  const handleMenuClick = ({ key }) => {
    // 处理导航跳转
    if (key === 'home') navigate('/');
    else if (key === 'detail') navigate('/detail');
    else if (key === 'faq') navigate('/collapse'); // 修正 FAQ 路由
    else if (key === 'motion') navigate('/motion'); // 修正 motion 路由
    else if (key === 'user') navigate('/user');
  };

  const handleLogout = () => {
    dispatch(logout());
    message.success('已退出登录');
    navigate('/');
  };

  // 动态生成菜单项
  const menuItems = [
    ...items,
    ...(isAuthenticated ? [{ key: 'user', label: '用户中心', icon: <UserOutlined /> }] : []),
  ];

  return (
    <Layout>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#fff', padding: '0 20px' }}>
        <div className="demo-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer', marginRight: 20 }}>
          {/* 这里可以放置Logo图片或文字 */}
          <span style={{ fontSize: '18px', fontWeight: 'bold' }}>Logo</span>
        </div>
        <Menu
          theme="light"
          mode="horizontal"
          defaultSelectedKeys={['home']}
          selectedKeys={[location.pathname === '/' ? 'home' : location.pathname.substring(1)]}
          items={menuItems}
          onClick={handleMenuClick}
          style={{ flex: 1, minWidth: 0, borderBottom: 'none' }} 
        />
        
        {isAuthenticated ? (
          <Button 
            danger
            icon={<LogoutOutlined />} 
            onClick={handleLogout}
            style={{ marginLeft: '16px' }}
          >
            退出登录
          </Button>
        ) : (
          <Button 
            type="primary" 
            icon={<UserOutlined />} 
            onClick={() => setIsLoginOpen(true)}
            style={{ marginLeft: '16px' }}
          >
            登录 / 注册
          </Button>
        )}
      </Header>
      
      <Login 
        open={isLoginOpen} 
        onCancel={() => setIsLoginOpen(false)} 
      />
    </Layout>
  );
};
export default AppHeader;
