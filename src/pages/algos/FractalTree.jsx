
import React, { useRef, useEffect } from 'react';
import Sketch from 'react-p5';

export const FractalTree = ({ params, setP5Instance }) => {
  const setup = (p5, canvasParentRef) => {
    p5.createCanvas(600, 600).parent(canvasParentRef);
    if (setP5Instance) setP5Instance(p5);
  };

  const draw = (p5) => {
    p5.background(0);
    p5.stroke(params.color);
    p5.translate(p5.width / 2, p5.height);
    branch(p5, params.length);
  };

  const branch = (p5, len) => {
    p5.line(0, 0, 0, -len);
    p5.translate(0, -len);
    
    if (len > 4) {
      p5.push();
      p5.rotate(p5.radians(params.angle));
      branch(p5, len * params.ratio);
      p5.pop();
      
      p5.push();
      p5.rotate(-p5.radians(params.angle));
      branch(p5, len * params.ratio);
      p5.pop();
    }
  };

  return <Sketch setup={setup} draw={draw} />;
};

export const defaultFractalTreeParams = {
  length: 150,
  angle: 25,
  ratio: 0.67,
  color: '#52c41a',
};

export const FractalTreeControls = [
  { key: 'length', label: '主干长度 (Length)', min: 50, max: 200, step: 1 },
  { key: 'angle', label: '分叉角度 (Angle)', min: 0, max: 90, step: 1 },
  { key: 'ratio', label: '缩减比例 (Ratio)', min: 0.5, max: 0.8, step: 0.01 },
];
