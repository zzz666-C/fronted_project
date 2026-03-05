import React, { useEffect, useState } from 'react';
import { Card, Descriptions, Avatar, Spin, App, Tabs, List, Empty, Button } from 'antd';
import { UserOutlined, EditOutlined, DownloadOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../store/authSlice';
import { authService, artworkService } from '../services/api';
import { motion } from 'framer-motion';

const Profile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [myArtworks, setMyArtworks] = useState([]); 
  const { message } = App.useApp();
  const { token, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    if (token) {
      fetchProfile();
    } else {
       // Should not happen if protected, but just in case
       setLoading(false);
    }
  }, [token]);

  const fetchProfile = async () => {
    try {
      console.log('Current Token:', token);

      // 并行请求：获取个人资料和作品列表
      // If we already have user in redux, maybe we don't need to fetch profile? 
      // But let's fetch to be fresh and get artworks.
      const [profileData, artworksData] = await Promise.all([
        authService.getProfile(token),
        artworkService.getUserArtworks(token)
      ]);

      console.log('Profile Data:', profileData);
      
      if (profileData && profileData.user) {
        dispatch(updateUser(profileData.user));
      }
      
      setMyArtworks(artworksData || []);
      
    } catch (error) {
      console.error('Fetch profile error:', error);
      message.error('获取数据失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (url, filename) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = filename || 'artwork.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      message.success('下载开始');
    } catch (error) {
      console.error('Download failed:', error);
      message.error('下载失败，请稍后重试');
    }
  };

  const handleEdit = (item) => {
    if (item.algo_type === 'free_draw') {
        // 跳转到 Detail 页面，并传递图片 URL
        navigate('/detail', { state: { restoreImage: item.image_url, restoreParams: item.params } });
    } else {
        const algoMap = { 
            'flow_field_demo': 1, 
            'fractal_tree': 2, 
            'game_of_life': 3, 
            'wave_interference': 4,
            'phyllotaxis': 5,
            'reaction_diffusion': 6
        };
        const id = algoMap[item.algo_type] || 1;
        navigate(`/product/${id}`, { state: { remixParams: item.params } });
    }
  };

  if (loading) return <Spin tip="加载中..." />;

  const items = [
    {
      key: '1',
      label: '基本信息',
      children: (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Descriptions bordered column={1}>
            <Descriptions.Item label="用户 ID">{user?.id}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{user?.email}</Descriptions.Item>
            <Descriptions.Item label="注册时间">{user?.created_at ? new Date(user.created_at).toLocaleString() : '-'}</Descriptions.Item>
            <Descriptions.Item label="最后登录">{user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : '-'}</Descriptions.Item>
          </Descriptions>
        </motion.div>
      ),
    },
    {
      key: '2',
      label: '我的作品',
      children: (
        <List
          grid={{ gutter: 16, column: 3 }}
          dataSource={myArtworks}
          locale={{ emptyText: <Empty description="暂无作品，快去创作吧！" /> }}
          renderItem={(item, index) => (
            <List.Item>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                whileHover={{ y: -5 }}
              >
                <Card 
                  title={item.algo_type} 
                  size="small"
                  actions={[
                    <Button 
                      type="link" 
                      icon={<EditOutlined />}
                      onClick={() => handleEdit(item)}
                    >
                      编辑/Remix
                    </Button>,
                    <Button 
                      type="link" 
                      icon={<DownloadOutlined />}
                      disabled={!item.image_url || item.image_url.includes('placeholder')}
                      onClick={() => handleDownload(item.image_url, `${item.algo_type}-${item.created_at}.png`)}
                    >
                      下载
                    </Button>
                  ]}
                  cover={
                    item.image_url && !item.image_url.includes('placeholder') ? (
                      <motion.img 
                        alt={item.algo_type} 
                        src={item.image_url} 
                        style={{ height: 160, objectFit: 'cover' }} 
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      />
                    ) : null
                  }
                >
                  {!item.image_url || item.image_url.includes('placeholder') ? (
                    <div style={{ height: 100, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ fontSize: 12, color: '#666', padding: 10 }}>
                         Params: {JSON.stringify(item.params).slice(0, 30)}...
                      </div>
                    </div>
                  ) : null}
                </Card>
              </motion.div>
            </List.Item>
          )}
        />
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card title="个人中心" bordered={false}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24 }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <Avatar size={64} icon={<UserOutlined />} src={user?.user_metadata?.avatar_url} />
          </motion.div>
          <div style={{ marginLeft: 16 }}>
            <motion.h2 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ margin: 0 }}
            >
              {user?.user_metadata?.full_name || user?.email}
            </motion.h2>
            <motion.span 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{ color: '#999' }}
            >
              {user?.email}
            </motion.span>
          </div>
        </div>
        
        <Tabs defaultActiveKey="1" items={items} />
      </Card>
    </motion.div>
  );
};

export default Profile;
