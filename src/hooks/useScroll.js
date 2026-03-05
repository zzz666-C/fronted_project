import { useState, useRef, useEffect, useCallback } from 'react';

/**
 * 管理横向滚动容器的 Hook
 * @param {Array} deps 依赖项数组，用于在数据变化时重新绑定监听器
 * @returns {Object} 包含 ref, 按钮状态, 滚动处理函数
 */
export const useScroll = (deps = []) => {
  const scrollContainerRef = useRef(null);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(false);

  // 检查滚动位置，决定按钮显隐
  const checkScrollButtons = useCallback(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      
      // 容差值设为 2px，避免计算精度问题
      // 左侧是否有内容可滚
      const canScrollLeft = scrollLeft > 2;
      // 右侧是否有内容可滚 (scrollWidth - clientWidth 是最大滚动距离)
      // 注意：当内容不足以滚动时，scrollWidth === clientWidth，此时 canScrollRight 为 false，符合逻辑
      const canScrollRight = scrollLeft < (scrollWidth - clientWidth - 2);

      setShowLeftBtn(canScrollLeft);
      setShowRightBtn(canScrollRight);
    }
  }, []);

  // 执行滚动操作
  const handleScroll = useCallback((direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      // 获取当前可视宽度，作为滚动步长 (半屏)
      const scrollAmount = container.clientWidth / 2;
      
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  }, []);

  // 监听滚动和尺寸变化
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // 1. 初始化检查
    checkScrollButtons();

    // 2. 监听滚动事件
    container.addEventListener('scroll', checkScrollButtons);

    // 3. 使用 ResizeObserver 监听容器尺寸变化
    // 这比 window.resize 更准确，能处理各种布局变化导致的尺寸改变
    const resizeObserver = new ResizeObserver(() => {
      checkScrollButtons();
    });
    resizeObserver.observe(container);

    // 4. 监听子元素变化（如果内容是动态加载的，scrollWidth 会变）
    // 我们观察容器的第一个子元素（通常是滚动的长列表），或者直接观察容器本身属性变化
    // 但 ResizeObserver 默认只观察 content box，所以如果子元素撑大了容器，container 的 scrollWidth 会变
    // 最稳妥的方式是：如果 props 传入了数据源，将其作为依赖触发 useEffect。
    // 但作为通用 Hook，我们可以观察 MutationObserver 或者简单的定时轮询（不推荐）。
    // 这里我们假设组件会因数据变化重渲染，从而触发这个 useEffect 重新执行（如果依赖项变了）。
    // 由于 checkScrollButtons 依赖为空，这个 Effect 只在挂载时执行一次。
    // 为了应对图片加载等导致的内容变长，我们可以保留一个 ResizeObserver 监听子元素。
    if (container.firstElementChild) {
       resizeObserver.observe(container.firstElementChild);
    }

    return () => {
      container.removeEventListener('scroll', checkScrollButtons);
      resizeObserver.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkScrollButtons, ...deps]);

  return {
    scrollRef: scrollContainerRef,
    showLeftBtn,
    showRightBtn,
    handleScroll,
    checkScrollButtons
  };
};