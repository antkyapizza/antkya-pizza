'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Procedural 3D pizza + cactus silhouette (inspired by the ANTAKYA logo).
 * Built from primitives so the scene ships with zero external model files.
 * Swap the geometries below for real GLTF assets (e.g. /models/pizza.glb)
 * for full photorealism — the rig (lighting, float, parallax) stays the same.
 */

function Pizza() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y += 0.0025;
    const { x, y } = state.pointer;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, y * 0.15, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -x * 0.1, 0.05);
  });

  const pepperoni = Array.from({ length: 9 }).map((_, i) => {
    const angle = (i / 9) * Math.PI * 2;
    const r = 1.35 + (i % 2) * 0.35;
    return [Math.cos(angle) * r, 0.22, Math.sin(angle) * r] as [number, number, number];
  });

  const basil = Array.from({ length: 6 }).map((_, i) => {
    const angle = (i / 6) * Math.PI * 2 + 0.4;
    const r = 0.7 + (i % 2) * 0.5;
    return [Math.cos(angle) * r, 0.24, Math.sin(angle) * r] as [number, number, number];
  });

  return (
    <group ref={group}>
      {/* crust */}
      <mesh receiveShadow castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <cylinderGeometry args={[2.6, 2.6, 0.28, 64]} />
        <meshStandardMaterial color="#D9AE6E" roughness={0.55} metalness={0.05} />
      </mesh>
      {/* cheese */}
      <mesh receiveShadow castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0.16, 0]}>
        <cylinderGeometry args={[2.35, 2.4, 0.12, 64]} />
        <meshStandardMaterial color="#F2CE6E" roughness={0.4} metalness={0.05} />
      </mesh>
      {/* sauce ring */}
      <mesh receiveShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <ringGeometry args={[0.4, 2.25, 64]} />
        <meshStandardMaterial color="#B5432E" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* pepperoni */}
      {pepperoni.map((p, i) => (
        <mesh key={`pep-${i}`} position={p} castShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.08, 24]} />
          <meshStandardMaterial color="#9C3A2E" roughness={0.5} />
        </mesh>
      ))}
      {/* basil leaves */}
      {basil.map((p, i) => (
        <mesh key={`basil-${i}`} position={p} rotation={[0, i, 0]} castShadow>
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshStandardMaterial color="#4C7A57" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Cactus() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.03;
  });
  return (
    <group ref={ref} position={[3.6, -0.6, -1.5]} scale={0.8}>
      <mesh castShadow>
        <capsuleGeometry args={[0.32, 1.4, 8, 16]} />
        <meshStandardMaterial color="#2C4B36" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0.42, 0.35, 0]} rotation={[0, 0, Math.PI / 2.4]}>
        <capsuleGeometry args={[0.18, 0.7, 8, 16]} />
        <meshStandardMaterial color="#2C4B36" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[-0.4, 0.6, 0]} rotation={[0, 0, -Math.PI / 2.6]}>
        <capsuleGeometry args={[0.16, 0.6, 8, 16]} />
        <meshStandardMaterial color="#3A6146" roughness={0.7} />
      </mesh>
    </group>
  );
}

function FloatingIngredient({
  position,
  color,
  shape = 'sphere',
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  shape?: 'sphere' | 'ring';
  scale?: number;
}) {
  return (
    <Float speed={1.4} rotationIntensity={1.2} floatIntensity={1.6}>
      <mesh position={position} scale={scale} castShadow>
        {shape === 'sphere' ? <sphereGeometry args={[0.18, 16, 16]} /> : <torusGeometry args={[0.18, 0.06, 12, 24]} />}
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
    </Float>
  );
}

export function PizzaScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: [0, 3.2, 6.2], fov: 42 }}
      className="!absolute inset-0"
    >
      <color attach="background" args={['transparent']} />
      <ambientLight intensity={0.55} />
      <directionalLight
        castShadow
        position={[4, 6, 4]}
        intensity={1.4}
        shadow-mapSize={[1024, 1024]}
        color="#FFE8C2"
      />
      <pointLight position={[-4, 2, -3]} intensity={0.6} color="#4C7A57" />

      <Suspense fallback={null}>
        <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.8}>
          <Pizza />
        </Float>
        <Cactus />

        <FloatingIngredient position={[-2.8, 1.4, 0.5]} color="#B5432E" />
        <FloatingIngredient position={[2.6, 2.1, 1.2]} color="#F2CE6E" shape="ring" scale={1.2} />
        <FloatingIngredient position={[-2.2, -0.6, 1.8]} color="#4C7A57" />
        <FloatingIngredient position={[2.9, -1, -0.4]} color="#9C3A2E" scale={0.8} />

        <ContactShadows position={[0, -1.15, 0]} opacity={0.5} scale={12} blur={2.4} far={4} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
