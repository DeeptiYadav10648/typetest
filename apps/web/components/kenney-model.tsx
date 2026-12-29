"use client";

import { Clone, useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  Component,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";

type Vector3Tuple = [number, number, number];

type KenneyModelProps = {
  url: string;
  position?: Vector3Tuple;
  rotation?: Vector3Tuple;
  scale?: number | Vector3Tuple;
  anchor?: "ground" | "origin";
};

export function KenneyModel({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  anchor = "ground",
}: KenneyModelProps) {
  const { scene } = useGLTF(url);
  const offset = useMemo(() => {
    if (anchor === "origin") return [0, 0, 0] as Vector3Tuple;
    scene.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(scene);
    if (bounds.isEmpty()) throw new Error(`The model at ${url} has no visible geometry.`);
    const center = bounds.getCenter(new THREE.Vector3());
    return [-center.x, -bounds.min.y, -center.z] as Vector3Tuple;
  }, [anchor, scene, url]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <Clone object={scene} position={offset} dispose={null} />
    </group>
  );
}

export type KenneyInstancePlacement = {
  position: Vector3Tuple;
  rotation?: Vector3Tuple;
  scale?: number | Vector3Tuple;
};

type InstancedKenneyModelProps = {
  url: string;
  placements: KenneyInstancePlacement[];
};

export function InstancedKenneyModel({
  url,
  placements,
}: InstancedKenneyModelProps) {
  const { scene } = useGLTF(url);
  const asset = useMemo(() => {
    scene.updateMatrixWorld(true);
    const meshes: THREE.Mesh[] = [];
    scene.traverse((object) => {
      if ((object as THREE.Mesh).isMesh) meshes.push(object as THREE.Mesh);
    });
    if (meshes.length !== 1) {
      throw new Error(`Instanced model ${url} must contain one mesh; found ${meshes.length}.`);
    }

    const source = meshes[0];
    const bounds = new THREE.Box3().setFromObject(scene);
    if (bounds.isEmpty()) throw new Error(`The model at ${url} has no visible geometry.`);
    const center = bounds.getCenter(new THREE.Vector3());
    const anchor = new THREE.Matrix4().makeTranslation(-center.x, -bounds.min.y, -center.z);

    return {
      geometry: source.geometry,
      material: source.material,
      transform: anchor.multiply(source.matrixWorld.clone()),
    };
  }, [scene, url]);
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const transform = new THREE.Object3D();
    placements.forEach((placement, index) => {
      transform.position.set(...placement.position);
      transform.rotation.set(...(placement.rotation ?? [0, 0, 0]));
      if (typeof placement.scale === "number") {
        transform.scale.setScalar(placement.scale);
      } else {
        transform.scale.set(...(placement.scale ?? [1, 1, 1]));
      }
      transform.updateMatrix();
      transform.matrix.multiply(asset.transform);
      mesh.setMatrixAt(index, transform.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [asset, placements]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[asset.geometry, asset.material, placements.length]}
      dispose={null}
    />
  );
}

export function CameraLookAt({ target }: { target: Vector3Tuple }) {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.lookAt(...target);
    camera.updateProjectionMatrix();
  }, [camera, target]);
  return null;
}

export function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion;
}

type BoundaryProps = { children: ReactNode };
type BoundaryState = { failed: boolean };

export class KenneyAssetBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error("Local Kenney scenery failed to load.", error);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="kenney-asset-error" role="status">
          Local 3D scenery could not load; the procedural scene remains available.
        </div>
      );
    }
    return this.props.children;
  }
}
