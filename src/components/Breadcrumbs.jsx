import React from 'react';
import { Breadcrumb } from 'antd';
import { Link, useLocation } from 'react-router-dom';

const breadcrumbNameMap = {
  '/': '首页',
  '/products': 'Mac 产品',
  '/detail': '了解更多',
  '/collapse': 'GenArt Ecosystem',
  '/motion': '动画效果',
  '/user': '用户中心',
  '/user/profile': '个人资料',
  '/user/settings': '账户设置',
};

const Breadcrumbs = () => {
  const location = useLocation();
  const pathSnippets = location.pathname.split('/').filter((i) => i);

  // 动态生成面包屑项
  const extraBreadcrumbItems = pathSnippets.map((_, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
    
    // 如果当前路径片段是 'product'，则不生成面包屑项
    if (pathSnippets[index] === 'product') {
      return null;
    }

    // 处理动态路由名称（如 product/123）
    let name = breadcrumbNameMap[url];
    
    // 特殊处理：如果是产品详情页的具体 ID (例如 /product/1 中的 1)
    // 此时 url 是 /product/1，上一级是 /product (已被过滤)
    if (!name && pathSnippets[index - 1] === 'product') {
       name = '产品详情';
    }

    // 如果没有找到名称，默认显示路径片段本身
    if (!name) {
        name = pathSnippets[index];
    }

    return {
      key: url,
      title: <Link to={url}>{name}</Link>,
    };
  }).filter(item => item !== null); // 过滤掉 null 项

  const breadcrumbItems = [
    {
      key: 'home',
      title: <Link to="/">首页</Link>,
    },
    ...extraBreadcrumbItems,
  ];

  return (
    <div style={{ margin: '16px 0' }}>
      <Breadcrumb items={breadcrumbItems} />
    </div>
  );
};

export default Breadcrumbs;