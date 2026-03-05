import React, { useEffect, useState } from 'react';
import { Card, Avatar, List, Input, App, Skeleton } from 'antd'; // 引入 App
import { UserOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { authService } from '../services/api';

const Settings = () => {
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState(null);
  const { message } = App.useApp(); // 使用 useApp hook

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const data = await authService.getProfile(token);
      const user = data.user;
      
      setUserEmail(user.email);
      setAvatarUrl(user.user_metadata?.avatar_url);
    } catch (error) {
      message.error('获取设置信息失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="账户信息" bordered={false}>
      <Skeleton loading={loading} avatar active>
        <div style={{ maxWidth: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
            <Avatar size={80} icon={<UserOutlined />} src={avatarUrl} style={{ marginRight: 24 }} />
            <div>
                <h2 style={{ margin: '0 0 8px 0' }}>个人资料</h2>
                <div style={{ color: '#666' }}>管理您的账户信息</div>
            </div>
          </div>

          <List itemLayout="horizontal">
            <List.Item>
              <List.Item.Meta
                title="邮箱"
                description={
                  <Input 
                    value={userEmail} 
                    disabled 
                    bordered={false} 
                    style={{ paddingLeft: 0, color: '#000', fontSize: '16px' }}
                  />
                }
              />
            </List.Item>
            <List.Item>
              <List.Item.Meta
                title="密码"
                description={
                  <Input.Password
                    value="password_placeholder" // 实际密码通常不会从后端明文返回，这里仅作展示
                    disabled
                    bordered={false}
                    style={{ paddingLeft: 0, maxWidth: 200 }}
                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  />
                }
              />
            </List.Item>
          </List>
        </div>
      </Skeleton>
    </Card>
  );
};

export default Settings;
