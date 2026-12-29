"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type * as Three from "three";

const RacingKenneyAssets = dynamic(() => import("@/components/racing-kenney-assets"), {
  ssr: false,
  loading: () => null,
});

type RacingSceneProps = {
  progress: number;
  racing: boolean;
};

export default function RacingScene({ progress, racing }: RacingSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const racingRef = useRef(racing);
  const [sceneError, setSceneError] = useState("");

  useEffect(() => {
    progressRef.current = progress;
    racingRef.current = racing;
  }, [progress, racing]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let frame = 0;
    let renderer: Three.WebGLRenderer | undefined;
    let scene: Three.Scene | undefined;
    let resizeObserver: ResizeObserver | undefined;
    const textures = new Set<Three.Texture>();
    const materials = new Set<Three.Material>();

    const initialize = async () => {
      const THREE = await import("three");
      if (disposed) return;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      scene = new THREE.Scene();
      scene.background = new THREE.Color("#83c9f8");
      scene.fog = new THREE.Fog("#a4d9f4", 54, 165);

      const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 240);
      camera.position.set(0, 2, 14);
      camera.lookAt(0, 1.2, -25);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
      renderer.setSize(host.clientWidth, host.clientHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.appendChild(renderer.domElement);

      const hemi = new THREE.HemisphereLight("#e5f6ff", "#55724e", 2.1);
      scene.add(hemi);
      const sun = new THREE.DirectionalLight("#fff1d5", 3.2);
      sun.position.set(-18, 28, 12);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.left = -34;
      sun.shadow.camera.right = 34;
      sun.shadow.camera.top = 42;
      sun.shadow.camera.bottom = -32;
      sun.shadow.bias = -0.0002;
      scene.add(sun);
      const fill = new THREE.DirectionalLight("#7dbfff", 1.4);
      fill.position.set(22, 11, -26);
      scene.add(fill);

      const makeMaterial = (color: string, roughness = 0.78, metalness = 0) => {
        const material = new THREE.MeshStandardMaterial({ color, roughness, metalness });
        materials.add(material);
        return material;
      };
      const addMesh = <T extends Three.Object3D>(mesh: T, parent: Three.Object3D = scene!) => {
        if (mesh instanceof THREE.Mesh) {
          mesh.castShadow = false;
          mesh.receiveShadow = false;
        }
        parent.add(mesh);
        return mesh;
      };
      const addBox = (
        parent: Three.Object3D,
        size: [number, number, number],
        color: string,
        position: [number, number, number],
        options: { roughness?: number; metalness?: number; emissive?: string; emissiveIntensity?: number } = {},
      ) => {
        const material = new THREE.MeshStandardMaterial({
          color,
          roughness: options.roughness ?? 0.76,
          metalness: options.metalness ?? 0,
          emissive: options.emissive ?? "#000000",
          emissiveIntensity: options.emissiveIntensity ?? 0,
        });
        materials.add(material);
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
        mesh.position.set(...position);
        return addMesh(mesh, parent);
      };

      const grass = addMesh(new THREE.Mesh(
        new THREE.PlaneGeometry(260, 230),
        makeMaterial("#67ad75", 1),
      ));
      grass.rotation.x = -Math.PI / 2;
      grass.position.set(0, -0.22, -62);
      grass.receiveShadow = true;

      const asphaltCanvas = document.createElement("canvas");
      asphaltCanvas.width = 256;
      asphaltCanvas.height = 256;
      const asphaltContext = asphaltCanvas.getContext("2d");
      if (!asphaltContext) throw new Error("Could not create the race road texture.");
      asphaltContext.fillStyle = "#465064";
      asphaltContext.fillRect(0, 0, 256, 256);
      for (let index = 0; index < 5200; index += 1) {
        const shade = 55 + Math.floor(Math.random() * 70);
        asphaltContext.fillStyle = `rgba(${shade},${shade + 5},${shade + 12},${Math.random() * 0.32})`;
        asphaltContext.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 1 + Math.random() * 2);
      }
      const asphaltTexture = new THREE.CanvasTexture(asphaltCanvas);
      asphaltTexture.wrapS = THREE.RepeatWrapping;
      asphaltTexture.wrapT = THREE.RepeatWrapping;
      asphaltTexture.repeat.set(1, 8);
      asphaltTexture.colorSpace = THREE.SRGBColorSpace;
      textures.add(asphaltTexture);
      const asphaltMaterial = new THREE.MeshStandardMaterial({ map: asphaltTexture, roughness: 0.9 });
      materials.add(asphaltMaterial);
      const road = addMesh(new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 190), asphaltMaterial));
      road.position.set(0, -0.08, -62);
      road.receiveShadow = true;

      const shoulderMaterial = makeMaterial("#e9ebef", 0.78);
      const curbPink = makeMaterial("#ff5b78", 0.62);
      const barrierMaterial = makeMaterial("#e6eef8", 0.34, 0.56);
      const laneMaterial = makeMaterial("#fff4c8", 0.6, 0.08);
      addBox(scene, [1.15, 0.18, 190], "#e1e5e9", [-7.55, -0.04, -62]);
      addBox(scene, [1.15, 0.18, 190], "#e1e5e9", [7.55, -0.04, -62]);
      addBox(scene, [0.16, 0.035, 187], "#ffffff", [-6.6, 0.04, -62]);
      addBox(scene, [0.16, 0.035, 187], "#ffffff", [6.6, 0.04, -62]);
      addBox(scene, [0.12, 0.05, 186], "#f5c34f", [-6.36, 0.045, -62]);
      addBox(scene, [0.12, 0.05, 186], "#f5c34f", [6.36, 0.045, -62]);

      const laneMarkers: Array<{ mesh: Three.Mesh; baseZ: number }> = [];
      for (const laneX of [-2.25, 2.25]) {
        for (let index = 0; index < 15; index += 1) {
          const marker = addMesh(new THREE.Mesh(
            new THREE.BoxGeometry(0.11, 0.035, 4.1),
            laneMaterial,
          ));
          marker.position.set(laneX, 0.045, -144 + index * 12);
          laneMarkers.push({ mesh: marker, baseZ: marker.position.z });
        }
      }

      const roadsideSegments: Array<{ group: Three.Group; baseZ: number }> = [];
      for (let index = 0; index < 38; index += 1) {
        const z = -146 + index * 5;
        const segment = new THREE.Group();
        scene.add(segment);
        for (const side of [-1, 1]) {
          const curb = new THREE.Mesh(
            new THREE.BoxGeometry(0.52, 0.19, 2.45),
            index % 2 === 0 ? curbPink : shoulderMaterial,
          );
          curb.position.set(side * 7.24, 0.02, 0);
          addMesh(curb, segment);
          const post = new THREE.Mesh(
            new THREE.BoxGeometry(0.17, 0.9, 0.22),
            barrierMaterial,
          );
          post.position.set(side * 8.42, 0.48, 0);
          addMesh(post, segment);
          const postLight = new THREE.Mesh(
            new THREE.BoxGeometry(0.21, 0.12, 0.24),
            makeMaterial("#f8fdff", 0.24, 0.18),
          );
          postLight.position.set(side * 8.42, 0.99, 0);
          addMesh(postLight, segment);
        }
        roadsideSegments.push({ group: segment, baseZ: z });
      }
      addBox(scene, [0.24, 0.32, 186], "#d2deed", [-8.45, 0.84, -62], { metalness: 0.58 });
      addBox(scene, [0.24, 0.32, 186], "#d2deed", [8.45, 0.84, -62], { metalness: 0.58 });

      const lanePoleMaterial = makeMaterial("#f4f6f8", 0.4, 0.25);
      const createCar = (paintColor: string, playerCar = false) => {
        const car = new THREE.Group();
        const paint = new THREE.MeshPhysicalMaterial({
          color: paintColor,
          metalness: 0.58,
          roughness: 0.24,
          clearcoat: 1,
          clearcoatRoughness: 0.12,
        });
        const glass = new THREE.MeshPhysicalMaterial({
          color: "#0d2d4b",
          metalness: 0.68,
          roughness: 0.2,
          clearcoat: 1,
        });
        const rubber = makeMaterial("#141c2a", 0.82);
        const rim = makeMaterial("#b7d8ed", 0.24, 0.84);
        const tailLight = new THREE.MeshStandardMaterial({
          color: "#bb1238",
          emissive: "#ff1644",
          emissiveIntensity: 1.25,
          roughness: 0.22,
        });
        const cyanLight = new THREE.MeshStandardMaterial({
          color: "#d8fbff",
          emissive: playerCar ? "#30dfff" : "#fff1a0",
          emissiveIntensity: 2.5,
        });
        materials.add(paint);
        materials.add(glass);
        materials.add(tailLight);
        materials.add(cyanLight);
        const addCarMesh = (geometry: Three.BufferGeometry, material: Three.Material, position: [number, number, number]) => {
          const mesh = new THREE.Mesh(geometry, material);
          mesh.position.set(...position);
          addMesh(mesh, car);
          return mesh;
        };
        const createBodyGeometry = (sections: Array<{ z: number; width: number; bottom: number; top: number }>) => {
          const vertices: number[] = [];
          const indices: number[] = [];
          for (const section of sections) {
            const { z, width, bottom, top } = section;
            const bevel = Math.min(0.16, width * 0.18);
            const ring: Array<[number, number]> = [
              [-width + bevel, bottom],
              [-width, bottom + bevel],
              [-width, top - bevel],
              [-width + bevel, top],
              [width - bevel, top],
              [width, top - bevel],
              [width, bottom + bevel],
              [width - bevel, bottom],
            ];
            for (const [x, y] of ring) vertices.push(x, y, z);
          }
          for (let sectionIndex = 0; sectionIndex < sections.length - 1; sectionIndex += 1) {
            const first = sectionIndex * 8;
            const next = first + 8;
            for (let corner = 0; corner < 8; corner += 1) {
              const nextCorner = (corner + 1) % 8;
              indices.push(first + corner, next + corner, first + nextCorner);
              indices.push(first + nextCorner, next + corner, next + nextCorner);
            }
          }
          const frontCenter = vertices.length / 3;
          vertices.push(0, (sections[0].bottom + sections[0].top) / 2, sections[0].z);
          const back = sections.length - 1;
          const rearCenter = vertices.length / 3;
          vertices.push(0, (sections[back].bottom + sections[back].top) / 2, sections[back].z);
          for (let corner = 0; corner < 8; corner += 1) {
            const nextCorner = (corner + 1) % 8;
            indices.push(frontCenter, corner, nextCorner);
            indices.push(rearCenter, back * 8 + nextCorner, back * 8 + corner);
          }
          const geometry = new THREE.BufferGeometry();
          geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
          geometry.setIndex(indices);
          geometry.computeVertexNormals();
          return geometry;
        };
        const bodyGeometry = createBodyGeometry([
          { z: -1.98, width: 0.76, bottom: 0.37, top: 0.68 },
          { z: -1.58, width: 0.96, bottom: 0.27, top: 0.84 },
          { z: -0.5, width: 1.04, bottom: 0.23, top: 0.82 },
          { z: 0.82, width: 1.08, bottom: 0.26, top: 0.75 },
          { z: 1.55, width: 0.98, bottom: 0.32, top: 0.67 },
          { z: 1.98, width: 0.82, bottom: 0.4, top: 0.58 },
        ]);
        addCarMesh(bodyGeometry, paint, [0, 0, 0]);
        addCarMesh(new THREE.BoxGeometry(1.98, 0.27, 1.24), paint, [0, 0.86, -1.07]);
        addCarMesh(new THREE.BoxGeometry(1.88, 0.24, 0.76), paint, [0, 0.79, 1.45]);
        addCarMesh(createBodyGeometry([
          { z: -0.98, width: 0.58, bottom: 0.76, top: 1.06 },
          { z: -0.52, width: 0.68, bottom: 0.81, top: 1.38 },
          { z: 0.38, width: 0.67, bottom: 0.78, top: 1.38 },
          { z: 0.9, width: 0.54, bottom: 0.69, top: 1.04 },
        ]), glass, [0, 0, 0]);
        addCarMesh(new THREE.BoxGeometry(1.2, 0.13, 0.72), paint, [0, 1.37, -0.08]);
        addCarMesh(new THREE.BoxGeometry(1.72, 0.12, 0.2), paint, [0, 0.42, 1.96]);
        addCarMesh(new THREE.BoxGeometry(1.22, 0.09, 0.16), makeMaterial("#17233a", 0.5, 0.38), [0, 0.29, 1.91]);
        addCarMesh(new THREE.BoxGeometry(1.38, 0.075, 0.13), makeMaterial("#162844", 0.36, 0.52), [0, 1.02, 1.68]);
        addCarMesh(new THREE.BoxGeometry(0.07, 0.17, 0.08), makeMaterial("#162844", 0.36, 0.52), [-0.48, 0.92, 1.68]);
        addCarMesh(new THREE.BoxGeometry(0.07, 0.17, 0.08), makeMaterial("#162844", 0.36, 0.52), [0.48, 0.92, 1.68]);
        addCarMesh(new THREE.BoxGeometry(0.48, 0.065, 0.075), tailLight, [-0.62, 0.55, 2.035]);
        addCarMesh(new THREE.BoxGeometry(0.48, 0.065, 0.075), tailLight, [0.62, 0.55, 2.035]);
        addCarMesh(new THREE.BoxGeometry(0.42, 0.11, 0.12), cyanLight, [-0.68, 0.7, -1.88]);
        addCarMesh(new THREE.BoxGeometry(0.42, 0.11, 0.12), cyanLight, [0.68, 0.7, -1.88]);
        const wheels: Three.Mesh[] = [];
        for (const wheelX of [-1.02, 1.02]) {
          for (const wheelZ of [-1.18, 1.18]) {
            const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.3, 18), rubber);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(wheelX, 0.4, wheelZ);
            addMesh(wheel, car);
            const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.315, 16), rim);
            hub.rotation.z = Math.PI / 2;
            hub.position.copy(wheel.position);
            addMesh(hub, car);
            wheels.push(wheel, hub);
          }
        }
        const underglowMaterial = new THREE.MeshBasicMaterial({
          color: playerCar ? "#24ccff" : paintColor,
          transparent: true,
          opacity: 0.42,
          side: THREE.DoubleSide,
        });
        materials.add(underglowMaterial);
        const underglow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.3), underglowMaterial);
        underglow.rotation.x = -Math.PI / 2;
        underglow.position.set(0, 0.12, 0);
        addMesh(underglow, car);
        if (playerCar) {
          const exhaustMaterial = new THREE.MeshStandardMaterial({
            color: "#58eaff",
            emissive: "#13aaff",
            emissiveIntensity: 2,
            transparent: true,
            opacity: 0.56,
          });
          materials.add(exhaustMaterial);
          for (const exhaustX of [-0.48, 0.48]) {
            const flame = new THREE.Mesh(new THREE.CylinderGeometry(0, 0.16, 0.8, 12), exhaustMaterial);
            flame.rotation.x = Math.PI / 2;
            flame.position.set(exhaustX, 0.34, 2.42);
            addMesh(flame, car);
          }
        }
        const glow = new THREE.PointLight(playerCar ? "#34dcff" : paintColor, playerCar ? 5 : 2.2, 10);
        glow.position.set(0, 0.38, 2.2);
        car.add(glow);
        car.traverse((object) => {
          if (object instanceof THREE.Mesh) object.castShadow = true;
        });
        car.position.y = 0.02;
        scene!.add(car);
        return { group: car, wheels };
      };

      const player = createCar("#1679ff", true);
      player.group.position.set(0, 0, 8.1);
      player.group.scale.setScalar(1.12);
      player.group.visible = false;
      const rivals = [
        { car: createCar("#ff553f"), x: -4.25, z: -10, phase: 0.5 },
        { car: createCar("#ffb235"), x: 1.8, z: -28, phase: 2.3 },
        { car: createCar("#b454ff"), x: 4.15, z: -14, phase: 4.1 },
      ];
      for (const rival of rivals) {
        rival.car.group.scale.setScalar(0.84);
        rival.car.group.visible = false;
      }

      const skyline = new THREE.Group();
      scene.add(skyline);
      const scenicObjects: Array<{ group: Three.Group; baseZ: number }> = [];
      const addTower = (x: number, z: number, height: number, color: string) => {
        const tower = new THREE.Group();
        const bodyMaterial = makeMaterial(color, 0.72);
        const roofMaterial = makeMaterial("#283558", 0.44, 0.3);
        const windowMaterial = new THREE.MeshStandardMaterial({
          color: "#ffd77a",
          emissive: "#ffb947",
          emissiveIntensity: 1.15,
          roughness: 0.28,
        });
        materials.add(windowMaterial);
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, height, 2.5), bodyMaterial);
        body.position.y = height / 2;
        addMesh(body, tower);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.15, 2.5, 5), roofMaterial);
        roof.position.y = height + 1;
        roof.rotation.y = Math.PI / 5;
        addMesh(roof, tower);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.8, 7), makeMaterial("#f0c976", 0.3, 0.58));
        spire.position.y = height + 3.05;
        addMesh(spire, tower);
        for (const row of [1.1, 2.7, 4.3]) {
          if (row > height - 0.5) continue;
          for (const windowX of [-0.75, 0.75]) {
            const window = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.62, 0.08), windowMaterial);
            window.position.set(windowX, row, 1.29);
            addMesh(window, tower);
          }
        }
        tower.position.set(x, 0, z);
        addMesh(tower, skyline);
        scenicObjects.push({ group: tower, baseZ: z });
      };
      addTower(-13.8, -45, 8, "#d9b58e");
      addTower(14.8, -61, 11, "#d2a7a0");
      addTower(-18, -86, 13, "#a9c2c3");
      addTower(20, -104, 9, "#c6ae8d");

      const treeMaterials = [
        makeMaterial("#3f9d69", 0.94),
        makeMaterial("#4ea96e", 0.94),
        makeMaterial("#2e805d", 0.94),
      ];
      const trunkMaterial = makeMaterial("#76513f", 0.95);
      for (let index = 0; index < 32; index += 1) {
        for (const side of [-1, 1]) {
          const tree = new THREE.Group();
          const scale = 0.75 + Math.random() * 0.9;
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.25, 1.7, 7), trunkMaterial);
          trunk.position.y = 0.85;
          addMesh(trunk, tree);
          const leaves = new THREE.Mesh(
            new THREE.ConeGeometry(1.15, 2.8, 7),
            treeMaterials[index % treeMaterials.length],
          );
          leaves.position.y = 2.65;
          addMesh(leaves, tree);
          const top = new THREE.Mesh(
            new THREE.ConeGeometry(0.78, 2.1, 7),
            treeMaterials[(index + 1) % treeMaterials.length],
          );
          top.position.y = 3.8;
          addMesh(top, tree);
          const z = -138 + index * 5.2;
          tree.position.set(side * (10.5 + (index % 4) * 1.1), 0, z);
          tree.scale.setScalar(scale);
          addMesh(tree, skyline);
          scenicObjects.push({ group: tree, baseZ: z });
        }
      }

      const balloon = (x: number, y: number, z: number, color: string) => {
        const group = new THREE.Group();
        const fabric = new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.8 });
        materials.add(fabric);
        const envelope = new THREE.Mesh(new THREE.SphereGeometry(1.35, 20, 16), fabric);
        envelope.scale.set(0.82, 1.22, 0.82);
        addMesh(envelope, group);
        const band = new THREE.Mesh(
          new THREE.TorusGeometry(0.99, 0.075, 8, 24),
          makeMaterial("#ffe7a3", 0.35, 0.2),
        );
        band.rotation.x = Math.PI / 2;
        band.position.y = 0.18;
        addMesh(band, group);
        const basket = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.4, 0.48), makeMaterial("#805c44", 0.9));
        basket.position.y = -2;
        addMesh(basket, group);
        for (const offset of [-0.18, 0.18]) {
          const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.52), lanePoleMaterial);
          rope.position.set(offset, -1.65, 0);
          addMesh(rope, group);
        }
        group.position.set(x, y, z);
        scene!.add(group);
      };
      balloon(-16, 11, -31, "#fa7891");
      balloon(18, 13, -58, "#f7b14d");
      balloon(10, 17, -112, "#b87aff");

      const cloudMaterial = makeMaterial("#eff9ff", 1);
      for (const [x, y, z, scale] of [
        [-22, 10, -43, 1.7],
        [22, 12, -48, 1.5],
        [-25, 15, -89, 2.1],
        [26, 11, -103, 1.8],
      ]) {
        const cloud = new THREE.Group();
        for (const [offsetX, offsetY, radius] of [[-1, 0, 1], [0, 0.36, 1.32], [1.05, 0.02, 0.88]] as const) {
          const puff = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 10), cloudMaterial);
          puff.position.set(offsetX, offsetY, 0);
          addMesh(puff, cloud);
        }
        cloud.position.set(x, y, z);
        cloud.scale.setScalar(scale);
        scene.add(cloud);
      }

      const arch = new THREE.Group();
      addBox(arch, [0.95, 7.1, 1.1], "#2142a3", [-13.1, 3.55, 0]);
      addBox(arch, [0.95, 7.1, 1.1], "#2142a3", [13.1, 3.55, 0]);
      addBox(arch, [27.8, 0.88, 1.2], "#2759c6", [0, 6.75, 0], { metalness: 0.52, emissive: "#163fbb", emissiveIntensity: 0.35 });
      addBox(arch, [28.4, 0.2, 1.3], "#4cdaff", [0, 6.24, 0], { emissive: "#2abfff", emissiveIntensity: 0.95 });
      addBox(arch, [1.05, 7.2, 1.14], "#f3f3ed", [-13.1, 3.55, 0.58]);
      addBox(arch, [1.05, 7.2, 1.14], "#ff526d", [13.1, 3.55, 0.58]);
      for (let index = 0; index < 16; index += 1) {
        addBox(
          arch,
          [0.85, 0.59, 0.06],
          index % 2 === 0 ? "#f8f9ff" : "#263252",
          [-12.2 + index * 1.63, 6.78, 0.62],
        );
      }
      arch.position.set(0, 0, -37);
      scene.add(arch);

      const signCanvas = document.createElement("canvas");
      signCanvas.width = 768;
      signCanvas.height = 180;
      const signContext = signCanvas.getContext("2d");
      if (signContext) {
        const signGradient = signContext.createLinearGradient(0, 0, 768, 180);
        signGradient.addColorStop(0, "#15348f");
        signGradient.addColorStop(0.55, "#294bd6");
        signGradient.addColorStop(1, "#132b77");
        signContext.fillStyle = signGradient;
        signContext.fillRect(0, 0, 768, 180);
        signContext.strokeStyle = "#56e1ff";
        signContext.lineWidth = 12;
        signContext.strokeRect(8, 8, 752, 164);
        signContext.font = "bold 96px sans-serif";
        signContext.textAlign = "center";
        signContext.textBaseline = "middle";
        signContext.fillStyle = "#fff";
        signContext.shadowColor = "#56cfff";
        signContext.shadowBlur = 20;
        signContext.fillText("TYPETEST", 384, 91);
      }
      if (signContext) {
        const signTexture = new THREE.CanvasTexture(signCanvas);
        signTexture.colorSpace = THREE.SRGBColorSpace;
        textures.add(signTexture);
        const signMaterial = new THREE.MeshBasicMaterial({ map: signTexture, side: THREE.DoubleSide });
        materials.add(signMaterial);
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 1.75), signMaterial);
        sign.position.set(0, 5.48, -36.34);
        scene.add(sign);
      }

      const clock = new THREE.Clock();
      const loop = () => {
        if (disposed || !renderer || !scene) return;
        const elapsed = clock.getElapsedTime();
        if (!reducedMotion) {
          const travel = progressRef.current * 1.35 + (racingRef.current ? elapsed * 14 : elapsed * 0.35);
          const wrapZ = (baseZ: number, offset: number, span: number, start: number) =>
            start + ((((baseZ - start + offset) % span) + span) % span);

          for (const marker of laneMarkers) {
            marker.mesh.position.z = wrapZ(marker.baseZ, travel, 168, -152);
          }
          for (const segment of roadsideSegments) {
            segment.group.position.z = wrapZ(segment.baseZ, travel * 0.92, 168, -152);
          }
          for (const object of scenicObjects) {
            object.group.position.z = wrapZ(object.baseZ, travel * 0.38, 190, -174);
          }
          for (const [index, rival] of rivals.entries()) {
            const relativeProgress = progressRef.current * (0.24 + index * 0.025);
            rival.car.group.position.z = rival.z + relativeProgress + Math.sin(elapsed * 0.55 + rival.phase) * 0.75;
            if (rival.car.group.position.z > 2) rival.car.group.position.z -= 126;
            rival.car.group.position.x = rival.x + Math.sin(elapsed * 0.8 + rival.phase) * (racingRef.current ? 0.32 : 0.08);
            for (const wheel of rival.car.wheels) wheel.rotation.x += 0.035;
          }
          player.group.position.y = 0.02 + Math.sin(elapsed * (racingRef.current ? 13 : 2.4)) * (racingRef.current ? 0.035 : 0.018);
          for (const wheel of player.wheels) wheel.rotation.x += racingRef.current ? 0.11 : 0.012;
          camera.position.x = Math.sin(elapsed * 0.24) * 0.12;
        }
        camera.lookAt(0, 1.2, -25);
        renderer.render(scene, camera);
        frame = window.requestAnimationFrame(loop);
      };

      const resize = () => {
        if (!renderer || !host.clientWidth || !host.clientHeight) return;
        renderer.setSize(host.clientWidth, host.clientHeight);
        camera.aspect = host.clientWidth / host.clientHeight;
        camera.updateProjectionMatrix();
      };
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      resize();
      frame = window.requestAnimationFrame(loop);
    };

    void initialize().catch((error: unknown) => {
      if (disposed) return;
      setSceneError(
        error instanceof Error
          ? `3D race view could not start: ${error.message}`
          : "3D race view could not start in this browser.",
      );
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      scene?.traverse((object) => {
        if ("isMesh" in object && object.isMesh) {
          (object as Three.Mesh).geometry.dispose();
        }
      });
      for (const material of materials) material.dispose();
      for (const texture of textures) texture.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <>
      <div className="racing-scene" ref={hostRef} aria-hidden="true">
        <RacingKenneyAssets progress={progress} racing={racing} />
      </div>
      {sceneError && <div className="race-scene-error" role="status">{sceneError}</div>}
    </>
  );
}
