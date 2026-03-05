import { nfts } from '../components/seed'; // 引入图片资源


// 模拟原始数据
export const originalProductList = [
  {
    id: 1,
    category: 'laptop', // 笔记本
    tag: '新款',
    title: 'MacBook Air',
    desc: '轻薄，重磅。',
    price: 'RMB 7,999 起',
    image: nfts[1], 
    chip: 'M3 芯片',
    colors: ['#2e3642', '#f0e5d3', '#7d7e80'],
  },
  {
    id: 2,
    category: 'laptop', // 笔记本
    tag: '强力推荐',
    title: 'MacBook Pro',
    desc: '性能猛兽。',
    price: 'RMB 12,999 起',
    image: nfts[1], 
    chip: 'M3 Pro / Max',
    colors: ['#000000', '#e3e4e5'],
  },
  {
    id: 3,
    category: 'desktop', // 台式机
    tag: '',
    title: 'iMac',
    desc: '也就是这么强。',
    price: 'RMB 10,999 起',
    image: nfts[2], 
    chip: 'M3 芯片',
    colors: ['#4477ce', '#4caf50', '#e91e63'],
  },
  {
    id: 4,
    category: 'desktop', // 台式机 (Mac mini 通常归为桌面端)
    tag: '超值',
    title: 'Mac mini',
    desc: '小巧超值。',
    price: 'RMB 4,499 起',
    image: nfts[2], 
    chip: 'M2 / M2 Pro',
    colors: ['#e3e4e5'],
  },
];