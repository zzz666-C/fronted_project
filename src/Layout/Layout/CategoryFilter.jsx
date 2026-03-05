import React, { memo } from 'react';
import { Segmented, ConfigProvider } from 'antd';

/**
 * CategoryFilter - 商品分类筛选器
 * @param {Array} options - 选项数组，例如 ['所有机型', '笔记本电脑', '台式电脑']
 * @param {string} value - 当前选中的值
 * @param {function} onChange - 切换时的回调函数
 */
const CategoryFilter = memo(({ options, value, onChange }) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Segmented: {
            itemSelectedBg: '#000000', // 选中背景色（黑色）
            itemSelectedColor: '#ffffff', // 选中文字色（白色）
            itemHoverColor: '#000000',
            trackBg: '#f5f5f7', // 轨道背景色（浅灰）
          },
        },
      }}
    >
      <Segmented
        options={options}
        value={value}
        onChange={onChange}
        size="large"
        style={{
          marginBottom: '40px',
          fontWeight: 500,
        }}
      />
    </ConfigProvider>
  );
});

export default CategoryFilter;
