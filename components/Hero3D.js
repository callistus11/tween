'use client';
import { useRef, useMemo, useEffect, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import './SynergyMaterial';

function SynergySphere() {
  const meshRef = useRef();
  const wire1Ref = useRef();
  const wire2Ref = useRef();
  const matRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const tilt = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { camera } = state;
    const mx = mouse.current.x;
    const my = mouse.current.y;

    camera.position.x += (mx * 0.6 - camera.position.x) * 0.05;
    camera.position.y += (-my * 0.4 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    tilt.current.x += (my * 0.35 - tilt.current.x) * 0.06;
    tilt.current.y += (mx * 0.5 - tilt.current.y) * 0.06;

    if (matRef.current) {
      matRef.current.uTime = t;
    }

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0018;
      meshRef.current.rotation.x = Math.sin(t * 0.15) * 0.15 + tilt.current.x;
      meshRef.current.rotation.z = tilt.current.y * 0.3;
    }

    if (wire1Ref.current) {
      wire1Ref.current.rotation.copy(meshRef.current.rotation);
      wire1Ref.current.rotation.y -= 0.0009;
    }

    if (wire2Ref.current) {
      wire2Ref.current.rotation.copy(meshRef.current.rotation);
      wire2Ref.current.rotation.y += 0.0012;
      wire2Ref.current.rotation.x += 0.0005;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.45, 64]} />
        <synergyMaterial ref={matRef} uAmp={0.18} uColorA={new THREE.Color(0x003cb0)} uColorB={new THREE.Color(0x3e9dff)} />
      </mesh>
      <mesh ref={wire1Ref}>
        <icosahedronGeometry args={[1.48, 3]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.06} />
      </mesh>
      <mesh ref={wire2Ref}>
        <icosahedronGeometry args={[1.65, 3]} />
        <meshBasicMaterial color="#003cb0" wireframe transparent opacity={0.04} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const points = useRef();
  const count = 300;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    return pos;
  }, []);

  useFrame((state) => {
    points.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    points.current.rotation.x = state.clock.getElapsedTime() * 0.008;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#3e9dff" size={0.02} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

function Starfield() {
  const points = useRef();
  const count = 800;
  const data = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 18 + Math.random() * 22;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const b = 0.3 + Math.random() * 0.7;
      const isBlue = Math.random() > 0.6;
      colors[i * 3] = isBlue ? 0.24 * b : b;
      colors[i * 3 + 1] = isBlue ? 0.62 * b : b;
      colors[i * 3 + 2] = b;
    }
    return { pos, colors };
  }, []);

  useFrame((state) => {
    points.current.rotation.y = state.clock.getElapsedTime() * 0.005;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={data.pos} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={data.colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.08} transparent vertexColors sizeAttenuation />
    </points>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={1.2} color={0x0a1030} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color={0x3e9dff} />
      <pointLight position={[-4, -2, -3]} intensity={3.5} color={0x003cb0} distance={20} />
      <pointLight position={[0, 3, 4]} intensity={0.6} color={0xffffff} distance={20} />
      <SynergySphere />
      <ParticleField />
      <Starfield />
    </Canvas>
  );
}
