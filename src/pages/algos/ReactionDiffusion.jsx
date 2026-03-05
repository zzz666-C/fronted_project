
import React, { useRef, useEffect } from 'react';
import Sketch from 'react-p5';

// 基于 Reaction-Diffusion (Gray-Scott 模型)
// 需要 shader 实现性能才好，这里用 CPU 实现简化版 (性能较低，限制网格大小)
export const ReactionDiffusion = ({ params, setP5Instance }) => {
  const gridRef = useRef([]);
  const nextRef = useRef([]);
  const dA = 1.0;
  const dB = 0.5;

  const setup = (p5, canvasParentRef) => {
    p5.createCanvas(200, 200).parent(canvasParentRef); // 缩小分辨率以提高性能
    p5.pixelDensity(1);
    
    // 初始化网格
    const grid = [];
    const next = [];
    for (let x = 0; x < p5.width; x++) {
      grid[x] = [];
      next[x] = [];
      for (let y = 0; y < p5.height; y++) {
        grid[x][y] = { a: 1, b: 0 };
        next[x][y] = { a: 1, b: 0 };
      }
    }

    // 初始种子
    for (let i = 90; i < 110; i++) {
      for (let j = 90; j < 110; j++) {
        if (grid[i] && grid[i][j]) {
            grid[i][j].b = 1;
        }
      }
    }
    
    // 存入 ref 避免重渲染丢失
    gridRef.current = grid;
    nextRef.current = next;

    if (setP5Instance) setP5Instance(p5);
  };

  const draw = (p5) => {
    // 必须确保 grid 已经初始化
    if (!gridRef.current || gridRef.current.length === 0) return;
    
    p5.background(255);

    // 使用 params 更新模型参数
    const feed = params.feed;
    const k = params.kill;
    
    let grid = gridRef.current;
    let next = nextRef.current;

    for (let x = 1; x < p5.width - 1; x++) {
      for (let y = 1; y < p5.height - 1; y++) {
        let a = grid[x][y].a;
        let b = grid[x][y].b;
        next[x][y].a = a + (dA * laplaceA(x, y, grid) - a * b * b + feed * (1 - a));
        next[x][y].b = b + (dB * laplaceB(x, y, grid) + a * b * b - (k + feed) * b);

        next[x][y].a = p5.constrain(next[x][y].a, 0, 1);
        next[x][y].b = p5.constrain(next[x][y].b, 0, 1);
      }
    }

    p5.loadPixels();
    for (let x = 0; x < p5.width; x++) {
      for (let y = 0; y < p5.height; y++) {
        let pix = (x + y * p5.width) * 4;
        let a = next[x][y].a;
        let b = next[x][y].b;
        let c = p5.floor((a - b) * 255);
        c = p5.constrain(c, 0, 255);
        
        // 自定义颜色映射
        let col = p5.color(params.color);
        p5.pixels[pix + 0] = c * (p5.red(col)/255);
        p5.pixels[pix + 1] = c * (p5.green(col)/255);
        p5.pixels[pix + 2] = c * (p5.blue(col)/255);
        p5.pixels[pix + 3] = 255;
      }
    }
    p5.updatePixels();

    swap();
  };

  const swap = () => {
    let temp = gridRef.current;
    gridRef.current = nextRef.current;
    nextRef.current = temp;
  };

  const laplaceA = (x, y, grid) => {
    let sumA = 0;
    sumA += grid[x][y].a * -1;
    sumA += grid[x - 1][y].a * 0.2;
    sumA += grid[x + 1][y].a * 0.2;
    sumA += grid[x][y - 1].a * 0.2;
    sumA += grid[x][y + 1].a * 0.2;
    sumA += grid[x - 1][y - 1].a * 0.05;
    sumA += grid[x + 1][y - 1].a * 0.05;
    sumA += grid[x + 1][y + 1].a * 0.05;
    sumA += grid[x - 1][y + 1].a * 0.05;
    return sumA;
  };

  const laplaceB = (x, y, grid) => {
    let sumB = 0;
    sumB += grid[x][y].b * -1;
    sumB += grid[x - 1][y].b * 0.2;
    sumB += grid[x + 1][y].b * 0.2;
    sumB += grid[x][y - 1].b * 0.2;
    sumB += grid[x][y + 1].b * 0.2;
    sumB += grid[x - 1][y - 1].b * 0.05;
    sumB += grid[x + 1][y - 1].b * 0.05;
    sumB += grid[x + 1][y + 1].b * 0.05;
    sumB += grid[x - 1][y + 1].b * 0.05;
    return sumB;
  };

  return <Sketch setup={setup} draw={draw} />;
};

export const defaultReactionDiffusionParams = {
  feed: 0.055,
  kill: 0.062,
  color: '#eb2f96',
};

export const ReactionDiffusionControls = [
  { key: 'feed', label: 'Feed Rate', min: 0.01, max: 0.1, step: 0.001 },
  { key: 'kill', label: 'Kill Rate', min: 0.01, max: 0.1, step: 0.001 },
];
