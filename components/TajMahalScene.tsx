"use client";

import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshReflectorMaterial,
  OrbitControls,
  Stars
} from "@react-three/drei";
import { Suspense, useMemo } from "react";
import * as THREE from "three";

const MARBLE_COLOR = "#f8fafc";
const SANDSTONE_COLOR = "#d6c6b3";

export default function TajMahalScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [12, 8, 14], fov: 42, near: 0.1, far: 120 }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["#020617"]} />
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 16, 8]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <TajMahal />
        <Garden />
        <ReflectingPool />
        <Atmosphere />
        <Environment preset="sunset" />
      </Suspense>
      <OrbitControls
        enablePan={false}
        maxPolarAngle={Math.PI / 2.1}
        minDistance={8}
        maxDistance={26}
      />
    </Canvas>
  );
}

function TajMahal() {
  const decorativeElements = useMemo(() => createDecorativePoints(), []);

  return (
    <group position={[0, 0, 0]} castShadow receiveShadow>
      <group position={[0, 0.4, 0]}>
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[12, 0.8, 12]} />
          <meshStandardMaterial color={SANDSTONE_COLOR} roughness={0.5} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 0.55, 0]}>
          <boxGeometry args={[10, 0.6, 10]} />
          <meshStandardMaterial color={MARBLE_COLOR} roughness={0.18} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 2.6, 0]}>
          <boxGeometry args={[7, 4, 7]} />
          <meshStandardMaterial color={MARBLE_COLOR} roughness={0.16} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 2.6, 3.51]}>
          <boxGeometry args={[7, 4, 0.98]} />
          <meshStandardMaterial color={MARBLE_COLOR} roughness={0.18} />
        </mesh>

        <mesh castShadow receiveShadow position={[0, 2.6, -3.51]}>
          <boxGeometry args={[7, 4, 0.98]} />
          <meshStandardMaterial color={MARBLE_COLOR} roughness={0.18} />
        </mesh>

        <mesh castShadow receiveShadow position={[3.51, 2.6, 0]}>
          <boxGeometry args={[0.98, 4, 7]} />
          <meshStandardMaterial color={MARBLE_COLOR} roughness={0.18} />
        </mesh>

        <mesh castShadow receiveShadow position={[-3.51, 2.6, 0]}>
          <boxGeometry args={[0.98, 4, 7]} />
          <meshStandardMaterial color={MARBLE_COLOR} roughness={0.18} />
        </mesh>

        <Dome />
        <CornerMinarets />
        <SideDomes />
        <Chhatri canopies={decorativeElements} />
      </group>
    </group>
  );
}

function Dome() {
  return (
    <group position={[0, 4.7, 0]}>
      <Float speed={1} floatIntensity={0.2} rotationIntensity={0.15}>
        <mesh castShadow position={[0, 1.6, 0]}>
          <sphereGeometry args={[2.6, 48, 48]} />
          <meshStandardMaterial
            color={MARBLE_COLOR}
            roughness={0.12}
            metalness={0.06}
          />
        </mesh>
        <mesh castShadow position={[0, 3.4, 0]}>
          <coneGeometry args={[0.5, 1.4, 32]} />
          <meshStandardMaterial color="#facc15" roughness={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

function SideDomes() {
  const offsets = [
    [3.2, 3.4, 0],
    [-3.2, 3.4, 0],
    [0, 3.4, 3.2],
    [0, 3.4, -3.2]
  ];
  return (
    <group>
      {offsets.map((offset, index) => (
        <group key={`side-dome-${index}`} position={[offset[0], offset[1], offset[2]]}>
          <mesh castShadow position={[0, 0.6, 0]}>
            <sphereGeometry args={[1.1, 32, 32]} />
            <meshStandardMaterial color={MARBLE_COLOR} roughness={0.15} />
          </mesh>
          <mesh castShadow position={[0, 1.5, 0]}>
            <coneGeometry args={[0.3, 0.8, 16]} />
            <meshStandardMaterial color="#facc15" roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CornerMinarets() {
  const positions: [number, number, number][] = [
    [5.6, 4.2, 5.6],
    [-5.6, 4.2, 5.6],
    [5.6, 4.2, -5.6],
    [-5.6, 4.2, -5.6]
  ];

  return (
    <group>
      {positions.map((position, index) => (
        <group key={`minaret-${index}`} position={position}>
          <mesh castShadow receiveShadow position={[0, -3.8, 0]}>
            <cylinderGeometry args={[1, 1.1, 1, 32]} />
            <meshStandardMaterial color={SANDSTONE_COLOR} roughness={0.4} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 1, 0]}>
            <cylinderGeometry args={[0.55, 0.55, 8, 48]} />
            <meshStandardMaterial color={MARBLE_COLOR} roughness={0.1} />
          </mesh>
          <mesh castShadow position={[0, 5.2, 0]}>
            <cylinderGeometry args={[0.4, 0.5, 1.8, 32]} />
            <meshStandardMaterial color={MARBLE_COLOR} roughness={0.12} />
          </mesh>
          <mesh castShadow position={[0, 6.2, 0]}>
            <coneGeometry args={[0.55, 1.4, 24]} />
            <meshStandardMaterial color="#facc15" roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Chhatri({ canopies }: { canopies: THREE.Vector3[] }) {
  return (
    <group>
      {canopies.map((position, index) => (
        <group key={`canopy-${index}`} position={position.toArray()}>
          <mesh castShadow position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.38, 0.5, 1.2, 24]} />
            <meshStandardMaterial color={MARBLE_COLOR} roughness={0.16} />
          </mesh>
          <mesh castShadow position={[0, 1.3, 0]}>
            <sphereGeometry args={[0.5, 24, 24, 0, Math.PI]} />
            <meshStandardMaterial color={MARBLE_COLOR} roughness={0.16} />
          </mesh>
          <mesh castShadow position={[0, 1.9, 0]}>
            <coneGeometry args={[0.25, 0.6, 16]} />
            <meshStandardMaterial color="#facc15" roughness={0.22} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ReflectingPool() {
  return (
    <group position={[0, 0.02, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial color="#1e293b" roughness={0.9} metalness={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[4.2, 14]} />
        <MeshReflectorMaterial
          mirror={0.9}
          blur={[400, 100]}
          mixStrength={1.5}
          resolution={1024}
          depthScale={0.4}
          minDepthThreshold={0.3}
          maxDepthThreshold={0.9}
          color="#0f172a"
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function Garden() {
  const treePositions = useMemo(() => createGardenLayout(), []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#1e293b" roughness={1} />
      </mesh>

      {treePositions.map((pos, index) => (
        <group key={`tree-${index}`} position={pos}>
          <mesh castShadow position={[0, 0.8, 0]}>
            <sphereGeometry args={[0.9, 16, 16]} />
            <meshStandardMaterial color="#22c55e" roughness={0.8} />
          </mesh>
          <mesh castShadow receiveShadow position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.8, 12]} />
            <meshStandardMaterial color="#6b7280" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Atmosphere() {
  return (
    <group>
      <Stars
        radius={120}
        depth={50}
        count={1800}
        factor={8}
        saturation={0}
        fade
        speed={0.6}
      />
      <fog attach="fog" args={["#020617", 25, 70]} />
    </group>
  );
}

function createGardenLayout(): [number, number, number][] {
  const positions: [number, number, number][] = [];
  const rows = 6;
  const spacing = 2.6;
  for (let i = -rows; i <= rows; i++) {
    positions.push([spacing * 2, 0, i * spacing]);
    positions.push([-spacing * 2, 0, i * spacing]);
    if (i % 2 === 0) {
      positions.push([spacing * 3.6, 0, i * spacing + spacing / 2]);
      positions.push([-spacing * 3.6, 0, i * spacing + spacing / 2]);
    }
  }
  return positions;
}

function createDecorativePoints() {
  const points: THREE.Vector3[] = [];
  const radius = 3.8;
  const count = 16;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    points.push(new THREE.Vector3(x, 3.15, z));
  }
  return points;
}
