
import React, { useRef, useEffect } from 'react';
import Sketch from 'react-p5';

export const WaveInterference = ({ params, setP5Instance }) => {
  const draw = (p5) => {
    // 每次绘制前不清除背景，或者清除背景
    p5.background(0);
    p5.loadPixels();
    
    // 使用 pixelDensity 优化高分屏性能
    const d = p5.pixelDensity();
    const w = p5.width;
    const h = p5.height;
    
    // 降低分辨率计算以提高性能 (每 2x2 像素计算一次)
    const step = 2; 

    for (let x = 0; x < w; x += step) {
      for (let y = 0; y < h; y += step) {
        
        let d1 = p5.dist(x, y, params.x1, params.y1);
        let d2 = p5.dist(x, y, params.x2, params.y2);
        
        // 使用 params.freq 和 params.speed
        let color = p5.sin(d1 * params.freq + p5.frameCount * params.speed) + 
                    p5.sin(d2 * params.freq + p5.frameCount * params.speed);
        
        // 映射颜色 (-2 到 2) -> (0 到 1)
        let intensity = (color + 2) / 4;
        
        let c = p5.color(params.color);
        let r = p5.red(c) * intensity;
        let g = p5.green(c) * intensity;
        let b = p5.blue(c) * intensity;
        
        // 填充像素块 (为了性能，一次填充 step*step 个像素)
        for (let i = 0; i < step; i++) {
          for (let j = 0; j < step; j++) {
             // 边界检查
             if (x+i < w && y+j < h) {
                let index = 4 * ((y + j) * w * d + (x + i)) * d; // 简化计算，假设 d=1
                // 如果 d > 1，这里索引计算会更复杂，建议在 setup 中设置 pixelDensity(1)
                
                // 简单起见，我们假设 pixelDensity(1)
                let idx = 4 * ((y + j) * w + (x + i));
                p5.pixels[idx] = r;
                p5.pixels[idx + 1] = g;
                p5.pixels[idx + 2] = b;
                p5.pixels[idx + 3] = 255;
             }
          }
        }
      }
    }
    p5.updatePixels();
  };

  const setup = (p5, canvasParentRef) => {
    p5.createCanvas(600, 600).parent(canvasParentRef);
    p5.pixelDensity(1); // 强制 1x 像素密度以保证性能
    if (setP5Instance) setP5Instance(p5);
  };

  return <Sketch setup={setup} draw={draw} />;
};

export const defaultWaveInterferenceParams = {
  x1: 150, y1: 150,
  x2: 450, y2: 450,
  freq: 0.05,
  speed: 0.05,
  color: '#722ed1',
};

export const WaveInterferenceControls = [
  { key: 'freq', label: '波频 (Frequency)', min: 0.01, max: 0.2, step: 0.01 },
  { key: 'speed', label: '波动速度 (Speed)', min: 0.01, max: 0.2, step: 0.01 },
];
