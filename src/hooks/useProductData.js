import { useState, useMemo, useEffect } from 'react';
import { productService } from '../services/api';

/**
 * 管理产品数据的 Hook
 * @param {Array} initialData - 初始数据 (不再强制依赖，可为空)
 */
export const useProductData = (initialData = []) => {
  const [productList, setProductList] = useState([]);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. 获取后端数据
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productService.getAllProducts();
        setProductList(data);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError(err);
        // 如果 API 失败，可以使用传入的静态数据作为降级方案
        if (initialData.length > 0) {
          setProductList(initialData);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 移除 initialData 依赖，防止因父组件传入新数组导致无限循环

  // 2. 根据当前分类筛选数据
  const filteredList = useMemo(() => {
    if (currentCategory === 'all') return productList;
    return productList.filter(item => item.category === currentCategory);
  }, [currentCategory, productList]);

  const categories = useMemo(() => {
    // 确保 productList 不为空且有数据
    if (!productList || productList.length === 0) return [{ label: '全部', value: 'all' }];
    
    const uniqueCats = Array.from(new Set(productList.map(item => item.category)));
    return [
      { label: '全部', value: 'all' },
      ...uniqueCats.map(cat => ({
        label: cat === 'laptop' ? '笔记本' : cat === 'desktop' ? '台式机' : cat,
        value: cat
      }))
    ];
  }, [productList]);

  return {
    productList: filteredList, // 返回筛选后的列表
    currentCategory,
    setCurrentCategory,
    categories,
    loading,
    error
  };
};