"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import {
  KenneyAssetBoundary,
  KenneyModel,
  usePrefersReducedMotion,
} from "@/components/kenney-model";

const castle = "/assets/kenney/castle/models";

function DungeonModels({ progress }: { progress: number }) {
  const gate = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const reducedMotion = usePrefersReducedMotion();

  useFrame(() => {
    const amount = Math.max(0, Math.min(progress, 100)) / 100;
    const actorX = Math.sin(amount * Math.PI * 5) * 0.85;
    const actorZ = 6 - amount * 38;
    camera.position.set(actorX * 0.28, 5.1, actorZ + 13);
    camera.lookAt(actorX * 0.45, 1.5, actorZ - 4);
    if (gate.current) {
      gate.current.rotation.y = reducedMotion
        ? (amount >= 0.72 ? -Math.PI * 1.2 : 0)
        : -Math.max(0, amount - 0.72) * Math.PI * 1.2;
    }
  });

  return (
    <>
      <KenneyModel
        url={`${castle}/wall-doorway.glb`}
        position={[0, 0, -49]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[0.35, 3.35, 3.8]}
      />
      <KenneyModel
        url={`${castle}/wall.glb`}
        position={[-3.45, 0, -49]}
        scale={[3.1, 3.35, 0.35]}
      />
      <KenneyModel
        url={`${castle}/wall.glb`}
        position={[3.45, 0, -49]}
        scale={[3.1, 3.35, 0.35]}
      />
      <group ref={gate} position={[0, 0, -48.7]}>
        <KenneyModel
          url={`${castle}/gate.glb`}
          rotation={[0, Math.PI / 2, 0]}
          scale={[0.35, 4.4, 3.8]}
        />
      </group>
      <KenneyModel url={`${castle}/stairs-stone.glb`} position={[-2.3, 0, -19]} scale={5} />
      <KenneyModel url={`${castle}/rocks-large.glb`} position={[2.3, 0, -32]} scale={2} />
    </>
  );
}

export default function DungeonKenneyAssets({ progress }: { progress: number }) {
  return (
    <div className="kenney-asset-overlay">
      <KenneyAssetBoundary>
        <Canvas
          aria-hidden="true"
          camera={{ position: [0, 5.1, 19], fov: 46, near: 0.1, far: 120 }}
          dpr={[1, 1.25]}
          frameloop="demand"
          gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        >
          <ambientLight color="#fff2dd" intensity={0.9} />
          <directionalLight color="#ff9b42" intensity={1.2} position={[-12, 18, 10]} />
          <directionalLight color="#ff6844" intensity={0.5} position={[10, 8, -12]} />
          <Suspense fallback={null}>
            <DungeonModels progress={progress} />
          </Suspense>
        </Canvas>
      </KenneyAssetBoundary>
    </div>
  );
}
