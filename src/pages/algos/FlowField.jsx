
import React, { useRef } from 'react';
import Sketch from 'react-p5';

export const FlowField = ({ params, setP5Instance }) => {
  const setup = (p5, canvasParentRef) => {
    p5.createCanvas(600, 600).parent(canvasParentRef);
    p5.background(0);
    if (setP5Instance) setP5Instance(p5);
  };

  const draw = (p5) => {
    p5.background(0, 20); // 拖尾效果
    
    p5.stroke(params.color);
    p5.strokeWeight(2);
    
    for (let i = 0; i < params.particleCount; i++) {
      let x = p5.random(p5.width);
      let y = p5.random(p5.height);
      
      // 简单的噪点运动
      let n = p5.noise(x * params.noiseScale, y * params.noiseScale, p5.frameCount * 0.01 * (params.speed / 5));
      let angle = n * p5.TWO_PI * 4;
      
      let len = 10;
      p5.line(x, y, x + p5.cos(angle) * len, y + p5.sin(angle) * len);
    }
  };

  return <Sketch setup={setup} draw={draw} />;
};

export const defaultFlowFieldParams = {
  speed: 5,
  noiseScale: 0.02,
  particleCount: 100,
  color: '#1677ff',
};

export const FlowFieldControls = [
  { key: 'speed', label: '流动速度 (Speed)', min: 1, max: 10, step: 1 },
  { key: 'noiseScale', label: '噪点缩放 (Noise Scale)', min: 0.001, max: 0.05, step: 0.001 },
  { key: 'particleCount', label: '粒子密度 (Count)', min: 50, max: 500, step: 10 },
];
