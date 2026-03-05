
import React, { useRef, useEffect } from 'react';
import Sketch from 'react-p5';

export const Phyllotaxis = ({ params, setP5Instance }) => {
  const setup = (p5, canvasParentRef) => {
    p5.createCanvas(600, 600).parent(canvasParentRef);
    p5.angleMode(p5.DEGREES);
    p5.background(0);
    if (setP5Instance) setP5Instance(p5);
  };

  const draw = (p5) => {
    p5.background(0, 10); // 拖尾效果
    p5.translate(p5.width / 2, p5.height / 2);

    // 绘制 params.points 个点
    // 为了动画效果，我们每帧只绘制一部分，或者全部重绘
    // 这里选择每帧重绘整个图案，适合动态调节参数
    
    p5.background(0); // 清除背景重新绘制
    for (let i = 0; i < params.points; i++) {
      let a = i * params.angle;
      let r = params.spread * p5.sqrt(i);
      
      let x = r * p5.cos(a);
      let y = r * p5.sin(a);
      
      // 颜色根据角度和距离变化
      let c = p5.color(params.color);
      // 简单的色相偏移逻辑 (需要 HSB 模式更好，这里简化为 RGB 混合)
      let hueOffset = (i % 255); 
      p5.fill(p5.red(c), p5.green(c) - hueOffset/2, p5.blue(c) + hueOffset/2);
      p5.noStroke();
      p5.ellipse(x, y, params.size, params.size);
    }
  };

  return <Sketch setup={setup} draw={draw} />;
};

export const defaultPhyllotaxisParams = {
  angle: 137.5,
  spread: 4,
  size: 4,
  points: 1000,
  color: '#ffec3d',
};

export const PhyllotaxisControls = [
  { key: 'angle', label: '生长角度 (Angle)', min: 130, max: 145, step: 0.1 },
  { key: 'spread', label: '扩散系数 (Spread)', min: 2, max: 10, step: 0.1 },
  { key: 'size', label: '花瓣大小 (Size)', min: 2, max: 10, step: 1 },
  { key: 'points', label: '花瓣数量 (Points)', min: 100, max: 2000, step: 10 },
];
