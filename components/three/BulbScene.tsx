"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

// ─── Shared progress ref passed down ──────────────────────────────────────────
interface BulbProps {
  progressRef: React.MutableRefObject<number>;
}

// ─── Filament ─────────────────────────────────────────────────────────────────
function Filament({ progressRef }: BulbProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (!meshRef.current) return;
    const p = progressRef.current;
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = p * 6;
    mat.color.setRGB(1, 0.55 + p * 0.35, p * 0.15);
    mat.emissive.setRGB(1, 0.45 + p * 0.4, 0.05 + p * 0.1);
  });

  // Curved filament path using TubeGeometry + CatmullRomCurve3
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.12, -0.3, 0),
    new THREE.Vector3(-0.12, 0.05, 0),
    new THREE.Vector3(-0.06, 0.15, 0),
    new THREE.Vector3(0, 0.05, 0),
    new THREE.Vector3(0.06, 0.15, 0),
    new THREE.Vector3(0.12, 0.05, 0),
    new THREE.Vector3(0.12, -0.3, 0),
  ]);
  const tubeGeo = new THREE.TubeGeometry(curve, 40, 0.008, 8, false);

  return (
    <mesh ref={meshRef} geometry={tubeGeo}>
      <meshStandardMaterial
        color="#ff8800"
        emissive="#ff4400"
        emissiveIntensity={0}
        roughness={0.3}
        metalness={0.6}
      />
    </mesh>
  );
}

// ─── Inner glow sphere ────────────────────────────────────────────────────────
function InnerGlow({ progressRef }: BulbProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (!meshRef.current) return;
    const p = progressRef.current;
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = p * 4;
    mat.opacity = p * 0.6;
    meshRef.current.scale.setScalar(0.4 + p * 0.55);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.55, 32, 32]} />
      <meshStandardMaterial
        color="#ffcc44"
        emissive="#ffaa00"
        emissiveIntensity={0}
        transparent
        opacity={0}
        depthWrite={false}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

// ─── Glass bulb shell ─────────────────────────────────────────────────────────
function GlassBulb({ progressRef }: BulbProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (!meshRef.current) return;
    const p = progressRef.current;
    // Subtle warm tint as glow increases
    const mat = meshRef.current.material as THREE.MeshPhysicalMaterial;
    mat.color.setRGB(0.92 + p * 0.08, 0.95 + p * 0.04, 1 - p * 0.12);
  });

  return (
    <mesh ref={meshRef} position={[0, 0.18, 0]}>
      {/* Flattened sphere for bulb shape */}
      <sphereGeometry args={[0.72, 64, 64]} />
      <meshPhysicalMaterial
        color="#eef5ff"
        transmission={0.92}
        thickness={0.4}
        roughness={0.05}
        ior={1.45}
        reflectivity={0.15}
        transparent
        opacity={0.85}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

// ─── Screw base ───────────────────────────────────────────────────────────────
function ScrewBase() {
  return (
    <group position={[0, -0.82, 0]}>
      {/* Collar */}
      <mesh>
        <cylinderGeometry args={[0.28, 0.32, 0.12, 32]} />
        <meshStandardMaterial color="#b8c4cc" roughness={0.3} metalness={0.9} />
      </mesh>
      {/* Thread segment 1 */}
      <mesh position={[0, -0.13, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.14, 32]} />
        <meshStandardMaterial color="#8a9ba8" roughness={0.25} metalness={0.95} />
      </mesh>
      {/* Thread segment 2 */}
      <mesh position={[0, -0.28, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.14, 32]} />
        <meshStandardMaterial color="#8a9ba8" roughness={0.25} metalness={0.95} />
      </mesh>
      {/* Thread rings */}
      {[-0.065, -0.135, -0.205, -0.28].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.235, 0.018, 8, 32]} />
          <meshStandardMaterial color="#6e7e8a" roughness={0.2} metalness={0.98} />
        </mesh>
      ))}
      {/* Contact tip */}
      <mesh position={[0, -0.38, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.06, 16]} />
        <meshStandardMaterial color="#c8d4dc" roughness={0.15} metalness={1} />
      </mesh>
    </group>
  );
}

// ─── Support wires ────────────────────────────────────────────────────────────
function SupportWires() {
  const wireMat = (
    <meshStandardMaterial color="#aabbcc" roughness={0.3} metalness={0.8} />
  );
  return (
    <group>
      <mesh position={[-0.12, -0.54, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.52, 8]} />
        {wireMat}
      </mesh>
      <mesh position={[0.12, -0.54, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.52, 8]} />
        {wireMat}
      </mesh>
    </group>
  );
}

// ─── Dynamic point light ──────────────────────────────────────────────────────
function BulbLight({ progressRef }: BulbProps) {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (!lightRef.current) return;
    const p = progressRef.current;
    lightRef.current.intensity = p * p * 12; // quadratic ramp for dramatic effect
    lightRef.current.color.setRGB(1, 0.7 + p * 0.2, 0.3 + p * 0.1);
  });

  return (
    <pointLight
      ref={lightRef}
      position={[0, 0.15, 0]}
      intensity={0}
      distance={8}
      decay={2}
    />
  );
}

// ─── Slow auto-rotation ───────────────────────────────────────────────────────
function BulbGroup({ progressRef }: BulbProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={groupRef}>
      <GlassBulb progressRef={progressRef} />
      <InnerGlow progressRef={progressRef} />
      <Filament progressRef={progressRef} />
      <SupportWires />
      <ScrewBase />
      <BulbLight progressRef={progressRef} />
    </group>
  );
}

// ─── Camera setup ─────────────────────────────────────────────────────────────
function CameraSetup() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0.2, 3.2);
    camera.lookAt(0, 0, 0);
  }, [camera]);
  return null;
}

// ─── Main exported Canvas scene ──────────────────────────────────────────────
interface BulbSceneProps {
  progressRef: React.MutableRefObject<number>;
}

export function BulbScene({ progressRef }: BulbSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0); // transparent background
      }}
    >
      <CameraSetup />

      {/* Ambient — keep very dark so glow pops */}
      <ambientLight intensity={0.08} />
      {/* Soft fill from above */}
      <directionalLight position={[2, 4, 2]} intensity={0.25} color="#b0c8e8" />
      {/* Subtle rim from behind */}
      <directionalLight position={[-2, -1, -3]} intensity={0.1} color="#1a3a6a" />

      <BulbGroup progressRef={progressRef} />

      {/* Bloom — makes the glow physically real */}
      <EffectComposer>
        <Bloom
          intensity={1.6}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.7}
          mipmapBlur
          radius={0.9}
        />
      </EffectComposer>
    </Canvas>
  );
}
