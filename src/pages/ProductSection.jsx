// src/pages/ProductSection.jsx
import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Typography, Button, Spin, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import { PlayCircleOutlined } from '@ant-design/icons';
import { artworkService } from '../services/api';
import { motion } from 'framer-motion';
import ThreeScene from '../components/ThreeScene'; // Import ThreeScene

// 导入本地图片
import img1 from '../assets/img/creatorbackground-1.jpeg';
import img2 from '../assets/img/creatorbackground-2.jpeg';
import img3 from '../assets/img/creatorbackground-3.jpeg';
import img4 from '../assets/img/creatorbackground-4.jpg';
import img6 from '../assets/img/creatorbackground-6.jpg';
import img8 from '../assets/img/creatorbackground-8.jpg';
import img9 from '../assets/img/creatorbackground-9.jpg';

const { Meta } = Card;
const { Title, Paragraph } = Typography;

// 模拟算法模板列表
const algoTemplates = [
  {
    id: 1,
    title: '粒子流场 (Flow Field)',
    description: '基于柏林噪声的流动粒子系统，模拟自然界中的流体运动。',
    cover: img1,
    tags: ['Generative', 'Noise', 'Particles']
  },
  {
    id: 2,
    title: '递归分形树 (Fractal Tree)',
    description: '通过递归算法生成的数学之树，展示分形几何的魅力。',
    cover: img2,
    tags: ['Fractal', 'Recursion', 'Nature']
  },
  {
    id: 3,
    title: '康威生命游戏 (Game of Life)',
    description: '经典的元胞自动机，模拟生命的演化与繁衍。',
    cover: img3,
    tags: ['Cellular', 'Automata', 'Simulation']
  },
  {
    id: 4,
    title: '波纹干扰 (Wave Interference)',
    description: '模拟双源波的干涉现象，产生迷幻的视觉效果。',
    cover: img4,
    tags: ['Physics', 'Wave', 'Math']
  },
  {
    id: 5,
    title: '叶序生成 (Phyllotaxis)',
    description: '模拟植物叶片或花瓣的螺旋排列，展现自然界的数学之美。',
    cover: img6,
    tags: ['Nature', 'Math', 'Spiral']
  },
  {
    id: 6,
    title: '反应扩散 (Reaction Diffusion)',
    description: '模拟化学物质的反应与扩散过程，生成类似斑马纹或珊瑚的图案。',
    cover: img8,
    tags: ['Chemistry', 'Simulation', 'Pattern']
  },
  {
    id: 7,
    title: '曼德博集合 (Mandelbrot Set)',
    description: '迭代复数函数生成的分形图案，展现混沌边缘的无限细节。',
    cover: img9,
    tags: ['Fractal', 'Chaos', 'Math']
  },
];

const Gallery = () => {
  const navigate = useNavigate();
  const [recentArtworks, setRecentArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentArtworks();
  }, []);

  const fetchRecentArtworks = async () => {
    try {
      // 获取社区最近生成的作品
      const data = await artworkService.getAllArtworks();
      setRecentArtworks(data || []);
    } catch (error) {
      console.error('Failed to fetch artworks', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemix = (art) => {
    if (art.algo_type === 'free_draw') {
        navigate('/detail', { state: { restoreImage: art.image_url, restoreParams: art.params } });
    } else {
        const algoMap = { 
            'flow_field_demo': 1, 
            'fractal_tree': 2, 
            'game_of_life': 3, 
            'wave_interference': 4,
            'phyllotaxis': 5,
            'reaction_diffusion': 6
        };
        const id = algoMap[art.algo_type] || 1;
        navigate(`/product/${id}`, { state: { remixParams: art.params } });
    }
  };

  return (
    <>
      <div style={{ padding: '40px 20px', maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1, backgroundColor: 'transparent' }}>
      
      {/* 1. 创作入口 */}
      <div style={{ marginBottom: 60, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Title level={1} style={{ fontSize: '3rem', background: 'linear-gradient(45deg, #1677ff, #722ed1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            GenArt Studio
          </Title>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        >
          <Paragraph style={{ fontSize: 18, color: '#666', maxWidth: 600, margin: '0 auto 40px' }}>
            探索算法的无限可能，创造属于你的数字艺术品。
          </Paragraph>
        </motion.div>
        
        <Row gutter={[24, 24]} justify="center">
          {algoTemplates.map((algo, index) => (
            <Col key={algo.id} xs={24} sm={12} md={8}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card
                  hoverable
                  onClick={() => navigate(`/product/${algo.id}`)}
                  cover={<img alt={algo.title} src={algo.cover} style={{ height: 200, objectFit: 'cover' }} />}
                  actions={[
                    <Button type="primary" icon={<PlayCircleOutlined />} onClick={() => navigate(`/product/${algo.id}`)}>
                      开始创作
                    </Button>
                  ]}
                  style={{ borderRadius: '12px', overflow: 'hidden' }}
                >
                  <Meta
                    title={algo.title}
                    description={
                      <>
                        <div style={{ height: 40, overflow: 'hidden', marginBottom: 10 }}>{algo.description}</div>
                        <div>
                          {algo.tags.map(tag => <Tag key={tag} color="blue">{tag}</Tag>)}
                        </div>
                      </>
                    }
                  />
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </div>

      {/* 2. 社区画廊 */}
      <div style={{ marginTop: 60 }}>
        <Title level={2}>社区画廊</Title>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 40 }}><Spin size="large" /></div>
        ) : (
          <Row gutter={[16, 16]}>
            {recentArtworks.map((art, index) => (
              <Col key={art.id} xs={12} sm={8} md={6}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.05 * index, duration: 0.4 }}
                  whileHover={{ y: -5 }}
                >
                  <Card
                    hoverable
                    onClick={() => handleRemix(art)}
                    cover={
                      <div style={{ 
                        height: 200, 
                        background: '#000', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        color: '#fff',
                        overflow: 'hidden'
                      }}>
                        {/* 这里如果有真实图片 URL 则显示图片，否则显示参数摘要 */}
                        {art.image_url && !art.image_url.includes('placeholder') ? (
                          <motion.img 
                            src={art.image_url} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.4 }}
                          />
                        ) : (
                          <div style={{ padding: 10, fontSize: 12 }}>
                            {art.algo_type}<br/>
                            Speed: {art.params.speed}
                          </div>
                        )}
                      </div>
                    }
                    style={{ borderRadius: '8px', overflow: 'hidden' }}
                  >
                    <Meta 
                      title={new Date(art.created_at).toLocaleDateString()} 
                      description={
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span>{art.algo_type}</span>
                          <Button type="link" size="small" style={{ padding: 0 }} onClick={(e) => {
                            e.stopPropagation();
                            handleRemix(art);
                          }}>Remix</Button>
                        </div>
                      } 
                    />
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        )}
      </div>
      </div>
    </>
  );
};

export default Gallery;
