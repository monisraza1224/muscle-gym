"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Dumbbell({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.3;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={group} position={position} rotation={rotation}>
        {/* Bar */}
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 2, 16]} />
          <meshStandardMaterial color="#666" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Left Weight */}
        <mesh position={[0, -0.85, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.15, 16]} />
          <meshStandardMaterial color="#F97316" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.95, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
          <meshStandardMaterial color="#EA580C" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Right Weight */}
        <mesh position={[0, 0.85, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.15, 16]} />
          <meshStandardMaterial color="#F97316" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
          <meshStandardMaterial color="#EA580C" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function WeightPlate({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.4;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.5}>
      <mesh ref={ref} position={position} scale={scale}>
        <torusGeometry args={[0.4, 0.12, 16, 32]} />
        <meshStandardMaterial color="#F97316" metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function Particles() {
  const count = 200;
  const mesh = useRef<THREE.Points>(null);
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
      mesh.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#F97316" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function GlowingSphere() {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime) * 0.05);
    }
  });

  return (
    <mesh ref={ref} position={[0, 0, -3]}>
      <sphereGeometry args={[2, 32, 32]} />
      <MeshDistortMaterial
        color="#F97316"
        distort={0.3}
        speed={2}
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#F97316" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#FB923C" />
        <directionalLight position={[0, 5, 5]} intensity={0.5} />
        
        <Dumbbell position={[-2.5, 1, 0]} rotation={[0.3, 0, 0.8]} />
        <Dumbbell position={[3, -0.5, -1]} rotation={[-0.2, 0.5, -0.5]} />
        <WeightPlate position={[2.5, 1.5, -1]} scale={0.8} />
        <WeightPlate position={[-3, -1.5, -2]} scale={0.6} />
        <GlowingSphere />
        <Particles />
      </Canvas>
    </div>
  );
}
