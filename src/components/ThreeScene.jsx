import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, MeshDistortMaterial } from '@react-three/drei';

const Geometries = () => {
  const group = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.rotation.x = t * 0.1;
    group.current.rotation.y = t * 0.15;
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[2, 1, -3]} scale={0.8}>
          <torusKnotGeometry args={[1, 0.3, 100, 16]} />
          <MeshDistortMaterial color="#722ed1" speed={2} distort={0.3} wireframe />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <mesh position={[-3, -1, -5]} scale={1.2}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#1677ff" wireframe />
        </mesh>
      </Float>
      
      <Float speed={3} rotationIntensity={1} floatIntensity={2}>
         <mesh position={[0, 2, -8]} scale={0.6}>
            <octahedronGeometry />
            <meshStandardMaterial color="#eb2f96" wireframe />
         </mesh>
      </Float>
    </group>
  );
};

const ThreeScene = () => {
  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100vw', 
      height: '100vh', 
      zIndex: -1, // Reverted to -1 to allow clicks to pass through
      pointerEvents: 'none',
      background: 'transparent' // Ensure container is transparent
    }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Geometries />
      </Canvas>
    </div>
  );
};

export default ThreeScene;
