import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function TrajectoryLine() {
  const groupRef = useRef<THREE.Group>(null);

  // Create the ascending trajectory path
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 50; i++) {
      const t = i / 50;
      const x = t * 8 - 4; // -4 to 4
      // Exponential growth curve
      const y = Math.pow(t, 1.8) * 3 - 1.5;
      pts.push([x, y, 0]);
    }
    return pts;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const children = groupRef.current.children;
      if (children[1]) {
        const mesh = children[1] as THREE.Mesh;
        if (mesh.material && 'opacity' in mesh.material) {
          (mesh.material as THREE.Material).opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.15;
        }
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main line */}
      <Line points={points} color="#3b82f6" lineWidth={2} />
      {/* Glow line */}
      <Line points={points} color="#60a5fa" lineWidth={4} transparent opacity={0.4} />
    </group>
  );
}

function DataPoint({ position, delay }: { position: [number, number, number]; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const baseY = position[1];

  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime - delay;
      if (time > 0) {
        ref.current.scale.setScalar(Math.min(1, time * 2));
        ref.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 1.5 + delay) * 0.05;
      }
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.2);
      glowRef.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 1.5 + delay) * 0.05;
    }
  });

  return (
    <group position={[position[0], 0, position[2]]}>
      {/* Glow */}
      <mesh ref={glowRef} position={[0, baseY, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.3} />
      </mesh>
      {/* Core */}
      <mesh ref={ref} position={[0, baseY, 0]} scale={0}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color="#60a5fa" />
      </mesh>
    </group>
  );
}

function InfrastructureLayer({ 
  position, 
  size, 
  delay,
  color = "#3b82f6"
}: { 
  position: [number, number, number]; 
  size: [number, number, number];
  delay: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const baseY = position[1];

  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime - delay;
      if (time > 0) {
        const progress = Math.min(1, time * 0.8);
        ref.current.scale.set(progress, progress, progress);
        ref.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 0.8 + delay * 2) * 0.03;
      }
    }
  });

  return (
    <mesh ref={ref} position={[position[0], baseY, position[2]]} scale={0}>
      <boxGeometry args={size} />
      <meshBasicMaterial 
        color={color} 
        transparent 
        opacity={0.15}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function GridPlane() {
  const ref = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = -1.8 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });

  return (
    <gridHelper
      ref={ref}
      args={[12, 24, "#1e3a5f", "#0f2744"]}
      rotation={[0, 0, 0]}
      position={[0, -1.8, 0]}
    />
  );
}

function ConnectingLines() {
  const groupRef = useRef<THREE.Group>(null);

  const connections = useMemo((): [number, number, number][][] => {
    return [
      [[-2.5, -0.8, 0], [-0.5, 0.2, 0.5]],
      [[-0.5, 0.2, 0.5], [1, 0.8, 0.3]],
      [[1, 0.8, 0.3], [2.5, 1.3, -0.2]],
      [[2.5, 1.3, -0.2], [3.5, 1.8, 0]],
    ];
  }, []);

  return (
    <group ref={groupRef}>
      {connections.map((points, i) => (
        <Line 
          key={i} 
          points={points} 
          color="#60a5fa" 
          transparent 
          opacity={0.3} 
          lineWidth={1}
          dashed
          dashSize={0.1}
          gapSize={0.05}
        />
      ))}
    </group>
  );
}

function ApexMarker() {
  const ref = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = 1.6 + Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
    if (innerRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      innerRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={ref} position={[3.8, 1.6, 0]}>
      {/* Outer glow */}
      <mesh>
        <octahedronGeometry args={[0.25, 0]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.2} />
      </mesh>
      {/* Inner core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshBasicMaterial color="#60a5fa" />
      </mesh>
    </group>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  const dataPoints: [number, number, number][] = [
    [-3.5, -1.2, 0],
    [-2.5, -0.8, 0],
    [-1.5, -0.3, 0],
    [-0.5, 0.2, 0],
    [0.5, 0.5, 0],
    [1.5, 0.9, 0],
    [2.5, 1.3, 0],
    [3.5, 1.55, 0],
  ];

  return (
    <group ref={groupRef}>
      <GridPlane />
      <TrajectoryLine />
      
      {/* Data points along trajectory */}
      {dataPoints.map((pos, i) => (
        <DataPoint key={i} position={pos} delay={i * 0.15} />
      ))}

      {/* Infrastructure layers - stacking in the middle */}
      <InfrastructureLayer position={[-0.5, -0.3, 0.5]} size={[1.2, 0.08, 0.8]} delay={0.8} />
      <InfrastructureLayer position={[0, 0.1, 0.3]} size={[1.4, 0.08, 0.9]} delay={1} />
      <InfrastructureLayer position={[0.5, 0.5, 0.4]} size={[1.3, 0.08, 0.7]} delay={1.2} />
      <InfrastructureLayer position={[1, 0.8, 0.2]} size={[1.1, 0.08, 0.6]} delay={1.4} />
      <InfrastructureLayer position={[1.5, 1.1, 0.3]} size={[0.9, 0.08, 0.5]} delay={1.6} color="#60a5fa" />

      <ConnectingLines />
      <ApexMarker />
    </group>
  );
}

export function FinancialTrajectory3D() {
  return (
    <div className="w-full h-full min-h-[400px] lg:min-h-[450px]">
      <Canvas
        camera={{ position: [0, 1, 6], fov: 45 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <Scene />
      </Canvas>
    </div>
  );
}