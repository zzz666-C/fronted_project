
import React, { useRef, useEffect } from 'react';
import Sketch from 'react-p5';

export const GameOfLife = ({ params, setP5Instance }) => {
  let grid;
  let cols;
  let rows;
  let resolution = 20;

  const draw = (p5) => {
    p5.background(0);
    
    // 使用 useRef 存储 grid 状态，或者直接在 p5 实例上挂载属性
    // 由于 react-p5 的 draw 函数每次渲染都会被调用，grid 变量在组件函数作用域内
    // 但是 grid 是局部变量，每次组件重渲染（params 变化）时，setup 不会重新跑，但 grid 变量会丢失吗？
    // 不会，因为 grid 定义在组件外？不对，grid 定义在组件内。
    // 问题在于：当 params 变化时，组件重新渲染，GameOfLife 函数重新执行，grid 被重置为 undefined (因为 setup 没跑)
    
    // 修复方案：将 grid 挂载到 p5 实例上，或者使用 useRef
    if (!p5.grid) return;

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        let x = i * resolution;
        let y = j * resolution;
        if (p5.grid[i][j] === 1) {
          p5.fill(params.color);
          p5.stroke(0);
          p5.rect(x, y, resolution - 1, resolution - 1);
        }
      }
    }

    // 控制演化速度: 使用 params.speed 控制帧率间隔
    // params.speed: 1 (快) -> 60 (慢)
    if (p5.frameCount % Math.max(1, Math.floor(61 - params.speed)) === 0) { 
        let next = make2DArray(cols, rows);
        for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
                let state = p5.grid[i][j];
                let neighbors = countNeighbors(p5.grid, i, j);
                if (state === 0 && neighbors === 3) {
                    next[i][j] = 1;
                } else if (state === 1 && (neighbors < 2 || neighbors > 3)) {
                    next[i][j] = 0;
                } else {
                    next[i][j] = state;
                }
            }
        }
        p5.grid = next;
    }
  };

  const setup = (p5, canvasParentRef) => {
    p5.createCanvas(600, 600).parent(canvasParentRef);
    cols = p5.width / resolution;
    rows = p5.height / resolution;
    
    // 初始化 grid 并挂载到 p5 实例
    p5.grid = make2DArray(cols, rows);
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        p5.grid[i][j] = p5.floor(p5.random(2));
      }
    }
    if (setP5Instance) setP5Instance(p5);
  };

  const make2DArray = (cols, rows) => {
    let arr = new Array(cols);
    for (let i = 0; i < arr.length; i++) {
      arr[i] = new Array(rows);
    }
    return arr;
  };

  const countNeighbors = (grid, x, y) => {
    let sum = 0;
    for (let i = -1; i < 2; i++) {
      for (let j = -1; j < 2; j++) {
        let col = (x + i + cols) % cols;
        let row = (y + j + rows) % rows;
        sum += grid[col][row];
      }
    }
    sum -= grid[x][y];
    return sum;
  };

  return <Sketch setup={setup} draw={draw} />;
};

export const defaultGameOfLifeParams = {
  speed: 10, // 越小越快
  color: '#faad14',
};

export const GameOfLifeControls = [
  { key: 'speed', label: '演化延迟 (Delay)', min: 1, max: 60, step: 1 }, // 实际上是 frameCount 取模
];
