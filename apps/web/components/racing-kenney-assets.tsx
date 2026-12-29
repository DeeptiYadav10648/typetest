"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import {
  CameraLookAt,
  InstancedKenneyModel,
  KenneyAssetBoundary,
  KenneyModel,
  type KenneyInstancePlacement,
  usePrefersReducedMotion,
} from "@/components/kenney-model";

const models = "/assets/kenney/racing/models";
const trackSegmentLength = 190 / 15;
const trackSegments = Array.from(
  { length: 15 },
  (_, index) => 33 - trackSegmentLength * (index + 0.5),
);
const barrierPlacements: KenneyInstancePlacement[] = Array.from(
  { length: 72 },
  (_, index) => {
    const side = index % 2 === 0 ? -1 : 1;
    const row = Math.floor(index / 2);
    return {
      position: [side * 7.8, 0.02, -150 + row * 4.2],
      scale: 4.5,
    };
  },
);
const pylonPlacements: KenneyInstancePlacement[] = Array.from(
  { length: 20 },
  (_, index) => ({
    position: [index % 2 === 0 ? -7.1 : 7.1, 0.02, -13 - Math.floor(index / 2) * 12],
    scale: 4,
  }),
);
const trees = Array.from({ length: 16 }, (_, index) => ({
  x: index % 2 === 0 ? -12.5 : 12.5,
  z: -22 - Math.floor(index / 2) * 13,
  scale: 3.3 + (index % 3) * 0.3,
}));

type RacingModelsProps = { progress: number; racing: boolean };

function RacingModels({ progress, racing }: RacingModelsProps) {
  const player = useRef<THREE.Group>(null);
  const rivalOne = useRef<THREE.Group>(null);
  const rivalTwo = useRef<THREE.Group>(null);
  const rivalThree = useRef<THREE.Group>(null);
  const laneMarks = useRef<THREE.Group>(null);
  const { size } = useThree();
  const reducedMotion = usePrefersReducedMotion();
  const playerScale = size.width < 600 ? 1.5 : 2;

  useFrame(({ clock }) => {
    const time = reducedMotion ? 0 : clock.getElapsedTime();
    const amount = Math.max(0, Math.min(progress, 100));
    const travel = amount * 1.35 + (racing ? time * 14 : time * 0.35);
    laneMarks.current?.children.forEach((marker, index) => {
      if (reducedMotion) return;
      const baseZ = -144 + (index % 15) * 12;
      marker.position.z = -152 + ((((baseZ + 152 + travel) % 168) + 168) % 168);
    });
    if (player.current) {
      player.current.position.y = 0.02 + (reducedMotion ? 0 : Math.sin(time * (racing ? 13 : 2.4)) * (racing ? 0.035 : 0.018));
    }
    [rivalOne, rivalTwo, rivalThree].forEach((ref, index) => {
      const group = ref.current;
      if (!group) return;
      const baseX = [-4.25, 1.8, 4.15][index];
      const baseZ = [-10, -28, -14][index];
      const phase = [0.5, 2.3, 4.1][index];
      group.position.z = baseZ + amount * (0.24 + index * 0.025) + Math.sin(time * 0.55 + phase) * 0.75;
      if (group.position.z > 2) group.position.z -= 126;
      group.position.x = baseX + (reducedMotion ? 0 : Math.sin(time * 0.8 + phase) * (racing ? 0.32 : 0.08));
    });
  });

  return (
    <>
      {trackSegments.map((z) => (
        <KenneyModel
          key={`road-${z}`}
          url={`${models}/roadStraight.glb`}
          position={[0, 0.002, z]}
          scale={[14, 1, trackSegmentLength]}
        />
      ))}
      <group ref={laneMarks}>
        {[-2.25, 2.25].flatMap((x, lane) =>
          Array.from({ length: 15 }, (_, index) => (
            <mesh
              key={`lane-${lane}-${index}`}
              position={[x, 0.04, -144 + index * 12]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <planeGeometry args={[0.11, 4.1]} />
              <meshBasicMaterial color="#fff4c8" />
            </mesh>
          )),
        )}
      </group>
      <InstancedKenneyModel url={`${models}/barrierRed.glb`} placements={barrierPlacements} />
      <InstancedKenneyModel url={`${models}/pylon.glb`} placements={pylonPlacements} />
      {trees.map((tree, index) => (
        <KenneyModel
          key={`tree-${index}`}
          url={`${models}/treeLarge.glb`}
          position={[tree.x, 0, tree.z]}
          scale={tree.scale}
        />
      ))}
      <KenneyModel url={`${models}/grandStand.glb`} position={[-15, 0, -45]} scale={2.5} />
      <KenneyModel url={`${models}/grandStand.glb`} position={[15, 0, -85]} scale={2.5} />
      <group ref={player} position={[0, 0.02, 8.1]}>
        <KenneyModel url={`${models}/raceCarRed.glb`} scale={playerScale} />
      </group>
      <group ref={rivalOne} position={[-4.25, 0.02, -10]}>
        <KenneyModel url={`${models}/raceCarOrange.glb`} scale={2.5} />
      </group>
      <group ref={rivalTwo} position={[1.8, 0.02, -28]}>
        <KenneyModel url={`${models}/raceCarGreen.glb`} scale={2.5} />
      </group>
      <group ref={rivalThree} position={[4.15, 0.02, -14]}>
        <KenneyModel url={`${models}/raceCarWhite.glb`} scale={2.5} />
      </group>
    </>
  );
}

export default function RacingKenneyAssets({ progress, racing }: RacingModelsProps) {
  return (
    <div className="kenney-asset-overlay">
      <KenneyAssetBoundary>
        <Canvas
          aria-hidden="true"
          camera={{ position: [0, 2, 14], fov: 54, near: 0.1, far: 240 }}
          dpr={[1, 1.35]}
          gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        >
          <CameraLookAt target={[0, 1.2, -25]} />
          <hemisphereLight color="#e5f6ff" groundColor="#55724e" intensity={1.2} />
          <directionalLight color="#fff1d5" intensity={1.4} position={[-18, 28, 12]} />
          <directionalLight color="#7dbfff" intensity={0.6} position={[22, 11, -26]} />
          <Suspense fallback={null}>
            <RacingModels progress={progress} racing={racing} />
          </Suspense>
        </Canvas>
      </KenneyAssetBoundary>
    </div>
  );
}
