import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Text } from '@react-three/drei';
import * as THREE from 'three';

interface BlochSphereProps {
  x: number;
  y: number;
  z: number;
}

const VectorArrow = ({ x, y, z }: { x: number, y: number, z: number }) => {
  const endPoint = new THREE.Vector3(y, z, x);
  const origin = new THREE.Vector3(0, 0, 0);
  
  return (
    <group>
      <Line points={[origin, endPoint]} color="#ef4444" lineWidth={4} />
      <mesh position={endPoint}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
    </group>
  );
};

export const BlochSphere = ({ x, y, z }: BlochSphereProps) => {
  return (
    <div className="w-full h-full min-h-[300px] bg-slate-900 rounded-xl overflow-hidden relative cursor-move">
      <Canvas camera={{ position: [2, 1.5, 2], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        
        {/* The Sphere */}
        <Sphere args={[1, 32, 32]}>
          <meshStandardMaterial color="#4f46e5" transparent opacity={0.15} wireframe />
        </Sphere>
        
        {/* Axes (ThreeJS X=BlochY, Y=BlochZ, Z=BlochX) */}
        {/* X Axis (Bloch Y) */}
        <Line points={[[-1.2, 0, 0], [1.2, 0, 0]]} color="#4b5563" />
        {/* Y Axis (Bloch Z) */}
        <Line points={[[0, -1.2, 0], [0, 1.2, 0]]} color="#4b5563" />
        {/* Z Axis (Bloch X) */}
        <Line points={[[0, 0, -1.2], [0, 0, 1.2]]} color="#4b5563" />
        
        {/* Labels */}
        <Text position={[0, 0, 1.4]} color="white" fontSize={0.12}>x</Text>
        <Text position={[1.4, 0, 0]} color="white" fontSize={0.12}>y</Text>
        <Text position={[0, 1.3, 0]} color="white" fontSize={0.12}>|0⟩</Text>
        <Text position={[0, -1.3, 0]} color="white" fontSize={0.12}>|1⟩</Text>
        
        {/* State Vector */}
        <VectorArrow x={x} y={y} z={z} />
        
        <OrbitControls enableZoom={false} />
      </Canvas>
      <div className="absolute bottom-2 right-2 text-xs text-slate-400 bg-slate-800/80 px-2 py-1 rounded">
        Drag to rotate
      </div>
    </div>
  );
};
