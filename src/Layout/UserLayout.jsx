import React from 'react';
import { Layout, Menu } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { UserOutlined, SettingOutlined } from '@ant-design/icons';

const { Sider, Content } = Layout;

const UserLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { key: '/user/profile', icon: <UserOutlined />, label: '个人资料' },
    { key: '/user/settings', icon: <SettingOutlined />, label: '账户设置' },
  ];

  return (
    <Layout style={{ minHeight: '600px', background: '#fff' }}>
      <Sider width={200} style={{ background: '#fff', borderRight: '1px solid #f0f0f0' }}>
        <Menu
          mode="inline"
          theme="light"
          selectedKeys={[location.pathname]}
          style={{ height: '100%', borderRight: 0 }}
          items={items}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <Layout style={{ padding: '0 24px 24px', background: '#fff' }}>
        <Content style={{ padding: 24, margin: 0, minHeight: 280, background: '#fff' }}>
          <Outlet /> {/* 子路由渲染位置 */}
        </Content>
      </Layout>
    </Layout>
  );
};

export default UserLayout;