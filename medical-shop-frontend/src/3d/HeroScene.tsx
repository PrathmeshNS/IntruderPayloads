import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sphere } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

const Capsule = ({ x }: { x: number }) => {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => { ref.current.rotation.y = clock.elapsedTime; });
  return <Float><mesh ref={ref} position={[x, 0, 0]}><capsuleGeometry args={[0.3, 1, 8, 16]} /><meshPhysicalMaterial color="#06B6D4" transmission={0.85} roughness={0.1} /></mesh></Float>;
};

export const HeroScene = () => (
  <Canvas camera={{ position: [0, 0, 5] }}>
    <ambientLight intensity={0.8} />
    <pointLight position={[2, 3, 2]} intensity={12} color="#3B82F6" />
    <Capsule x={-1.3} /><Capsule x={1.3} />
    <Sphere args={[0.12, 16, 16]} position={[0, 1.3, 0]}><meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={2} /></Sphere>
    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
  </Canvas>
);
