import React from 'react';
import { useRoutes } from 'react-router-dom';
import { ConfigProvider, Layout, App as AntdApp } from 'antd';
import routes from './routes/index'; // 导入配置
import AppHeader from './Layout/Header';
import AppFooter from './Layout/Footer';
import Breadcrumbs from './components/Breadcrumbs';
import ThreeScene from './components/ThreeScene'; // Import ThreeScene

const { Content } = Layout;

function App() {
  // 生成路由元素
  const element = useRoutes(routes);

  return (
    <ConfigProvider
      theme={{
        components: {
          // 针对 Layout 组件进行定制
          Layout: {
            headerBg: '#ffffff',      // 修改 Header 背景为白色
            headerHeight: 80,         // 修改 Header 高度为 80px
            
          },
          // 针对 Menu 组件进行定制（因为 Header 里通常有 Menu）
          Menu: {
            itemColor: '#333333',        // 修改菜单项文字颜色
            itemHoverColor: '#333333', // 悬停颜色
            
            itemSelectedBg: 'rgba(255,255,255,0.2)', // 修改选中项背景颜色
            itemBg: 'rgba(255,255,255,0.2)', // 修改背景颜色
            activeBarHeight: 0, // 去掉选中项底部横线
          },
        },
      }}
    >
      <AntdApp>
        <Layout style={{ minHeight: '100vh', background: 'transparent' }}>
          <ThreeScene /> {/* Global 3D Background */}
          <AppHeader />
          
           <Content style={{ padding: '0 20px', marginTop: 64 }}>
            <Breadcrumbs />
            {element} {/* 渲染路由内容 */}
          </Content>
          
          <AppFooter />
        </Layout>
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;
