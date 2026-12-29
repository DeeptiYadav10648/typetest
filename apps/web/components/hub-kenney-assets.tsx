"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import {
  CameraLookAt,
  KenneyAssetBoundary,
  KenneyModel,
} from "@/components/kenney-model";

const nature = "/assets/kenney/nature/models";
const castle = "/assets/kenney/castle/models";

function HubModels() {
  return (
    <>
      <KenneyModel url={`${castle}/tower-square.glb`} position={[-3.35, -0.56, -9.5]} scale={1.05} />
      <KenneyModel url={`${castle}/tower-square-roof.glb`} position={[-3.35, 0.82, -9.5]} scale={0.68} />
      <KenneyModel url={`${castle}/wall.glb`} position={[-2.3, -0.56, -9.5]} scale={1.05} />
      <KenneyModel url={`${castle}/tower-square-mid-door.glb`} position={[-1.25, -0.56, -9.5]} scale={1.05} />
      <KenneyModel url={`${nature}/tree_oak.glb`} position={[7.2, 4.55, -9]} scale={1.15} />
      <KenneyModel url={`${nature}/tree_pineTallA.glb`} position={[-7, 3.53, -6.3]} scale={0.76} />
      <KenneyModel url={`${nature}/cliff_block_rock.glb`} position={[5.8, 3.9, -9.7]} scale={1.35} />
      <KenneyModel url={`${nature}/rock_largeA.glb`} position={[6.15, 3.9, -8.3]} scale={1.25} />
      <KenneyModel url={`${nature}/ground_grass.glb`} position={[-7, 3.46, -6.3]} scale={1.2} />
    </>
  );
}

export default function HubKenneyAssets() {
  return (
    <div className="kenney-asset-overlay">
      <KenneyAssetBoundary>
        <Canvas
          aria-hidden="true"
          camera={{ position: [0, 6.3, 20], fov: 34, near: 0.1, far: 100 }}
          dpr={[1, 1.25]}
          frameloop="demand"
          gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        >
          <CameraLookAt target={[0, 2.5, 0]} />
          <ambientLight color="#eafaff" intensity={1.2} />
          <directionalLight color="#fff1c2" intensity={1.6} position={[-8, 16, 10]} />
          <directionalLight color="#53d9ff" intensity={0.6} position={[10, 8, -8]} />
          <Suspense fallback={null}>
            <HubModels />
          </Suspense>
        </Canvas>
      </KenneyAssetBoundary>
    </div>
  );
}
