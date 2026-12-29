"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type * as Three from "three";
import type { PlayableModeId } from "@/lib/modes";

const DungeonKenneyAssets = dynamic(() => import("@/components/dungeon-kenney-assets"), {
  ssr: false,
  loading: () => null,
});

type WorldMode = Exclude<PlayableModeId, "racing">;

type ProceduralWorldSceneProps = {
  mode: WorldMode;
  progress: number;
  playing: boolean;
};

const worldPalettes: Record<WorldMode, { sky: string; fog: string; ground: string; light: string }> = {
  tower: { sky: "#8bdff3", fog: "#a8eafa", ground: "#52ba83", light: "#fff1b5" },
  dungeon: { sky: "#170f1b", fog: "#332027", ground: "#43352f", light: "#ff9b42" },
  space: { sky: "#07172b", fog: "#102b45", ground: "#102844", light: "#71e7ff" },
  zombie: { sky: "#18251d", fog: "#304132", ground: "#344637", light: "#c7d58b" },
  parkour: { sky: "#8bd8f2", fog: "#b6e3ed", ground: "#32546a", light: "#ffe270" },
  treasure: { sky: "#71c9dc", fog: "#a8d8cc", ground: "#b58a4d", light: "#ffdc72" },
  battle: { sky: "#15405c", fog: "#1f5671", ground: "#276e85", light: "#ffd76b" },
};

const fallbackArt: Record<WorldMode, string> = {
  tower: "/images/tower.png",
  dungeon: "/images/dungeon.png",
  space: "/images/space.png",
  zombie: "/images/zombie.png",
  parkour: "/images/parkour.svg",
  treasure: "/images/treasure.png",
  battle: "/images/battle.svg",
};

export default function ProceduralWorldScene({
  mode,
  progress,
  playing,
}: ProceduralWorldSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const playingRef = useRef(playing);
  const renderCurrentRef = useRef<() => void>(() => {});
  const [sceneError, setSceneError] = useState("");
  const [sceneLoaded, setSceneLoaded] = useState(false);

  useEffect(() => {
    progressRef.current = progress;
    playingRef.current = playing;
    renderCurrentRef.current();
  }, [playing, progress]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let frame = 0;
    let renderer: Three.WebGLRenderer | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let scene: Three.Scene | undefined;
    const geometries = new Set<Three.BufferGeometry>();
    const materials = new Set<Three.Material>();
    const animated: Three.Object3D[] = [];
    const actors: Record<WorldMode, Three.Group> = {} as Record<WorldMode, Three.Group>;
    let rival: Three.Group | undefined;
    let camera: Three.PerspectiveCamera | undefined;
    let clock: Three.Clock | undefined;
    let reducedMotion = false;
    let loadingTimeout = 0;
    let loaded = false;

    setSceneLoaded(false);
    setSceneError("");
    const initialize = async () => {
      const THREE = await import("three");
      if (disposed) return;

      const lowPower =
        (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
        ("deviceMemory" in navigator &&
          typeof navigator.deviceMemory === "number" &&
          navigator.deviceMemory <= 4);
      reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const palette = worldPalettes[mode];
      scene = new THREE.Scene();
      scene.background = new THREE.Color(palette.sky);
      scene.fog = new THREE.Fog(palette.fog, mode === "space" ? 18 : 24, mode === "dungeon" ? 55 : 88);
      camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
      camera.position.set(0, mode === "tower" ? 9 : 5.2, mode === "tower" ? 19 : 13);
      camera.lookAt(0, mode === "tower" ? 4 : 1.5, -3);

      renderer = new THREE.WebGLRenderer({
        antialias: !lowPower,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.4));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.shadowMap.enabled = false;
      renderer.domElement.className = "procedural-world-canvas";
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.appendChild(renderer.domElement);

      const geometry = <T extends Three.BufferGeometry>(value: T) => {
        geometries.add(value);
        return value;
      };
      const material = <T extends Three.Material>(value: T) => {
        materials.add(value);
        return value;
      };
      const standard = (
        color: string,
        options: { roughness?: number; metalness?: number; emissive?: string; emissiveIntensity?: number } = {},
      ) =>
        material(
          new THREE.MeshStandardMaterial({
            color,
            roughness: options.roughness ?? 0.76,
            metalness: options.metalness ?? 0,
            emissive: options.emissive ?? "#000000",
            emissiveIntensity: options.emissiveIntensity ?? 0,
          }),
        );
      const addMesh = (
        parent: Three.Object3D,
        shape: Three.BufferGeometry,
        surface: Three.Material,
        position: [number, number, number],
      ) => {
        const object = new THREE.Mesh(geometry(shape), surface);
        object.position.set(...position);
        object.castShadow = false;
        object.receiveShadow = false;
        parent.add(object);
        return object;
      };
      const addGroup = (parent: Three.Object3D = scene!) => {
        const group = new THREE.Group();
        parent.add(group);
        return group;
      };
      const box = (
        parent: Three.Object3D,
        size: [number, number, number],
        color: string,
        position: [number, number, number],
        options: { emissive?: string; emissiveIntensity?: number; metalness?: number } = {},
      ) =>
        addMesh(
          parent,
          new THREE.BoxGeometry(...size),
          standard(color, options),
          position,
        );
      const sphere = (
        parent: Three.Object3D,
        radius: number,
        color: string,
        position: [number, number, number],
        emissive = "#000000",
      ) =>
        addMesh(
          parent,
          new THREE.SphereGeometry(radius, 16, 12),
          standard(color, { roughness: 0.44, emissive, emissiveIntensity: emissive === "#000000" ? 0 : 0.9 }),
          position,
        );
      const cylinder = (
        parent: Three.Object3D,
        radiusTop: number,
        radiusBottom: number,
        height: number,
        color: string,
        position: [number, number, number],
        sides = 10,
      ) =>
        addMesh(
          parent,
          new THREE.CylinderGeometry(radiusTop, radiusBottom, height, sides),
          standard(color),
          position,
        );
      const cone = (
        parent: Three.Object3D,
        radius: number,
        height: number,
        color: string,
        position: [number, number, number],
      ) =>
        addMesh(
          parent,
          new THREE.ConeGeometry(radius, height, 8),
          standard(color),
          position,
        );

      scene.add(new THREE.HemisphereLight("#eaf8ff", palette.ground, mode === "dungeon" ? 1.1 : 1.9));
      const keyLight = new THREE.DirectionalLight(palette.light, mode === "dungeon" ? 2.4 : 3);
      keyLight.position.set(-12, 18, 10);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(mode === "dungeon" ? "#ff6844" : "#49d5f1", 1.5);
      rimLight.position.set(10, 8, -12);
      scene.add(rimLight);

      const floor = addMesh(
        scene,
        new THREE.PlaneGeometry(110, 110),
        standard(palette.ground),
        [0, -0.15, -15],
      );
      floor.rotation.x = -Math.PI / 2;

      const character = (coat: string, trim: string) => {
        const actor = addGroup();
        const torso = addMesh(
          actor,
          new THREE.CapsuleGeometry(0.44, 0.82, 4, 8),
          standard(coat, { roughness: 0.38 }),
          [0, 1.05, 0],
        );
        torso.rotation.z = -0.04;
        sphere(actor, 0.48, "#f3cda6", [0, 1.95, 0]);
        sphere(actor, 0.055, "#172d3a", [-0.17, 1.98, 0.42]);
        sphere(actor, 0.055, "#172d3a", [0.17, 1.98, 0.42]);
        box(actor, [0.65, 0.18, 0.48], trim, [0, 1.44, 0.04]);
        for (const side of [-1, 1]) {
          const arm = addMesh(
            actor,
            new THREE.CapsuleGeometry(0.12, 0.42, 4, 7),
            standard(coat),
            [side * 0.59, 1.13, 0],
          );
          arm.rotation.z = side * 0.45;
          const leg = addMesh(
            actor,
            new THREE.CapsuleGeometry(0.15, 0.42, 4, 7),
            standard("#203748"),
            [side * 0.22, 0.33, 0],
          );
          leg.rotation.z = side * -0.08;
        }
        return actor;
      };

      const addTorch = (x: number, y: number, z: number) => {
        const flame = sphere(scene!, 0.22, "#ff9a3d", [x, y, z], "#ff642f");
        const light = new THREE.PointLight("#ff873d", 7, 14);
        light.position.set(x, y, z);
        scene!.add(light);
        animated.push(flame, light);
      };

      const addPalm = (x: number, z: number) => {
        cylinder(scene!, 0.18, 0.31, 3.1, "#815c36", [x, 1.5, z], 7).rotation.z = -0.16;
        for (let index = 0; index < 5; index += 1) {
          const frond = cone(scene!, 0.25, 2.35, "#4b9a64", [x + (index - 2) * 0.35, 3.35, z]);
          frond.rotation.z = Math.PI / 2 + (index - 2) * 0.25;
          frond.rotation.x = 0.25;
        }
      };

      if (mode === "tower") {
        const towerCore = cylinder(scene, 2.1, 2.35, 17, "#e6a55c", [0, 7.8, -4], 12);
        towerCore.material = standard("#e6a55c");
        for (let index = 0; index < 10; index += 1) {
          const angle = index * 0.86;
          const height = index * 1.55;
          const platform = cylinder(
            scene,
            index % 2 === 0 ? 2.8 : 2.5,
            2.6,
            0.4,
            index % 2 === 0 ? "#42c5ce" : "#56b77c",
            [Math.cos(angle) * 1.7, height, Math.sin(angle) * 1.7 - 4],
            8,
          );
          platform.rotation.y = angle;
          const stripe = addMesh(
            scene,
            new THREE.TorusGeometry(2.48, 0.075, 6, 32),
            standard("#ffe77a", { emissive: "#ffc83f", emissiveIntensity: 0.45 }),
            [Math.cos(angle) * 1.7, height + 0.24, Math.sin(angle) * 1.7 - 4],
          );
          stripe.rotation.x = Math.PI / 2;
          if (index % 2 === 0) {
            const obstacle = box(scene, [2.4, 0.25, 0.32], "#ed8450", [Math.cos(angle) * 1.7, height + 0.75, Math.sin(angle) * 1.7 - 4]);
            animated.push(obstacle);
          }
        }
        const ball = addGroup();
        sphere(ball, 0.68, "#37c9ed", [0, 0, 0], "#13a8e3");
        sphere(ball, 0.09, "#15364f", [-0.23, 0.1, 0.57]);
        sphere(ball, 0.09, "#15364f", [0.23, 0.1, 0.57]);
        addMesh(ball, new THREE.TorusGeometry(0.16, 0.04, 6, 12, Math.PI), standard("#173a4e"), [0, -0.13, 0.58]).rotation.z = Math.PI;
        actors.tower = ball;
        const cloud = sphere(scene, 2.2, "#dcf8ff", [-6, 4, -9]);
        cloud.scale.set(1.6, 0.42, 0.7);
        const secondCloud = sphere(scene, 1.7, "#effcff", [6, 7, -12]);
        secondCloud.scale.set(1.7, 0.45, 0.8);
        animated.push(cloud, secondCloud);
        const checkpoint = cylinder(scene, 0.12, 0.12, 12, "#fff0a1", [4.7, 6.1, -3], 7);
        checkpoint.rotation.z = Math.PI / 2;
        animated.push(checkpoint);
      }

      if (mode === "dungeon") {
        box(scene, [10, 0.35, 58], "#57463c", [0, -0.15, -22]);
        box(scene, [10, 0.42, 58], "#382b2a", [0, 5.3, -22]);
        for (const side of [-1, 1]) {
          box(scene, [0.8, 5.6, 60], "#6a5140", [side * 5, 2.55, -22]);
          for (let index = 0; index < 8; index += 1) {
            const pillar = cylinder(scene, 0.42, 0.54, 5, "#a17d58", [side * 4.25, 2.4, 4 - index * 7], 7);
            cylinder(scene, 0.65, 0.6, 0.36, "#d4ab71", [side * 4.25, 4.95, 4 - index * 7], 7);
            cylinder(scene, 0.58, 0.63, 0.36, "#d4ab71", [side * 4.25, -0.04, 4 - index * 7], 7);
            if (index % 2 === 0) addTorch(side * 3.35, 3.7, 1 - index * 7);
            pillar.rotation.y = Math.PI / 7;
          }
        }
        for (let index = 0; index < 9; index += 1) {
          box(scene, [0.055, 0.05, 56], "#bd9164", [-4.2 + index, 0.05, -22]);
        }
        actors.dungeon = character("#426b7c", "#e5a14d");
      }

      if (mode === "space") {
        const stars = new Float32Array(720);
        for (let index = 0; index < stars.length; index += 3) {
          stars[index] = (Math.random() - 0.5) * 75;
          stars[index + 1] = Math.random() * 34 + 1;
          stars[index + 2] = -Math.random() * 75;
        }
        const starGeometry = geometry(new THREE.BufferGeometry());
        starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(stars, 3));
        const starField = new THREE.Points(
          starGeometry,
          material(new THREE.PointsMaterial({ color: "#d3f8ff", size: 0.15 })),
        );
        scene.add(starField);
        const planet = sphere(scene, 4.1, "#dd864f", [12, 5.2, -32]);
        const planetRim = addMesh(scene, new THREE.TorusGeometry(5.7, 0.13, 8, 60), standard("#f4c968"), [12, 5.2, -32]);
        planetRim.rotation.x = 1.1;
        planet.scale.set(1.1, 0.86, 1);
        animated.push(planet, planetRim);
        for (let index = 0; index < 11; index += 1) {
          const asteroid = addMesh(
            scene,
            new THREE.DodecahedronGeometry(0.4 + (index % 4) * 0.16, 0),
            standard(index % 2 ? "#607c91" : "#896b56"),
            [(index % 5 - 2) * 3.5, 1.3 + (index % 4) * 1.3, -5 - index * 4],
          );
          asteroid.rotation.set(index * 0.3, index * 0.55, 0);
          animated.push(asteroid);
        }
        const ship = addGroup();
        addMesh(ship, new THREE.ConeGeometry(0.63, 2.2, 8), standard("#e3f5f6", { metalness: 0.42 }), [0, 0, -0.45]).rotation.x = -Math.PI / 2;
        box(ship, [2.4, 0.18, 0.8], "#3488aa", [0, -0.12, 0.28]);
        sphere(ship, 0.45, "#64dcf5", [0, 0.18, 0.4], "#24bfe8");
        for (const side of [-1, 1]) {
          const flame = cone(ship, 0.2, 1.35, "#ffae4e", [side * 0.65, 0, 1.4]);
          flame.rotation.x = Math.PI / 2;
          animated.push(flame);
        }
        actors.space = ship;
      }

      if (mode === "zombie") {
        box(scene, [56, 0.32, 62], "#465241", [0, -0.18, -20]);
        for (let index = 0; index < 14; index += 1) {
          const side = index % 2 === 0 ? -1 : 1;
          const z = 5 - Math.floor(index / 2) * 8;
          const grave = box(scene, [0.8, 1.4, 0.34], "#999b79", [side * (3.4 + (index % 3) * 0.42), 0.65, z]);
          grave.rotation.z = (index % 2 ? 1 : -1) * 0.08;
          box(scene, [0.13, 0.9, 0.1], "#d5d1a0", [side * (3.4 + (index % 3) * 0.42), 1, z + 0.2]);
        }
        for (const x of [-9, 9]) {
          for (let index = 0; index < 6; index += 1) {
            const trunk = cylinder(scene, 0.13, 0.25, 4.5, "#42392e", [x + index * 0.55, 2.2, -index * 8], 6);
            trunk.rotation.z = (index % 2 ? 1 : -1) * 0.14;
            cone(scene, 1.4, 3.4, "#526448", [x + index * 0.55, 5.2, -index * 8]);
          }
        }
        const enemy = character("#637d51", "#b8a555");
        enemy.position.set(1.2, 0, -12);
        rival = enemy;
        actors.zombie = character("#456f77", "#db9c55");
      }

      if (mode === "parkour") {
        const skylineColors = ["#e98257", "#3e7999", "#5b94a1", "#d19957"];
        for (let index = 0; index < 11; index += 1) {
          const side = index % 2 === 0 ? -1 : 1;
          const width = 4.1 + (index % 3) * 0.7;
          const height = 8 + (index % 4) * 2;
          const z = -3 - index * 5.8;
          const building = box(scene, [width, height, 4.4], skylineColors[index % skylineColors.length], [side * 8.2, height / 2 - 0.1, z]);
          building.rotation.y = side * -0.05;
          for (let row = 0; row < Math.floor(height / 2.5); row += 1) {
            for (const col of [-1, 1]) {
              box(scene, [0.46, 0.7, 0.08], "#9be8ed", [side * 8.2 + col * 0.9, row * 2.1 + 1.6, z + 2.24]);
            }
          }
          const roof = box(scene, [width + 0.3, 0.3, 4.8], "#ffe08c", [side * 8.2, height - 0.1, z]);
          animated.push(roof);
        }
        for (let index = 0; index < 6; index += 1) {
          const x = index % 2 === 0 ? -1.5 : 1.5;
          const z = 7 - index * 5.1;
          const platform = box(scene, [3.5, 0.42, 3.4], index % 2 ? "#38aebe" : "#eea45d", [x, 0.3 + (index % 3) * 0.6, z]);
          animated.push(platform);
        }
        actors.parkour = character("#2e8295", "#ffb44f");
      }

      if (mode === "treasure") {
        const sand = cylinder(scene, 12, 10.2, 1.3, "#d5ac63", [0, -0.74, -7], 16);
        sand.scale.z = 2.3;
        cylinder(scene, 11.4, 9, 0.45, "#55aa75", [0, -0.1, -7], 16).scale.z = 2.2;
        addPalm(-7, -9);
        addPalm(7, -13);
        addPalm(-8, -1);
        for (const x of [-4.5, -1.6, 2.3, 5.4]) {
          const pillar = cylinder(scene, 0.4, 0.55, 4.8, "#d1b07a", [x, 2.25, -16], 8);
          pillar.rotation.z = x % 2 ? 0.06 : -0.04;
          cylinder(scene, 0.77, 0.74, 0.36, "#f0cf8f", [x, 4.65, -16], 8);
        }
        for (let index = 0; index < 9; index += 1) {
          const coin = cylinder(scene, 0.34, 0.34, 0.12, "#ffdb55", [-4 + (index % 3) * 3.5, 0.6, 4 - Math.floor(index / 3) * 5.8], 12);
          coin.rotation.x = Math.PI / 2;
          animated.push(coin);
        }
        const chest = addGroup();
        box(chest, [2.6, 1.15, 1.4], "#9b522e", [0, 0.58, 0]);
        box(chest, [2.74, 0.35, 1.54], "#d18a3d", [0, 1.3, 0]);
        box(chest, [0.27, 0.72, 0.14], "#ffdb61", [0, 0.81, 0.77]);
        chest.position.set(0, 0, -19);
        animated.push(chest);
        actors.treasure = character("#47837c", "#f3c759");
      }

      if (mode === "battle") {
        const arena = cylinder(scene, 11, 11, 0.5, "#2b8297", [0, -0.42, -5], 32);
        arena.scale.z = 0.72;
        const ring = addMesh(scene, new THREE.TorusGeometry(8.5, 0.16, 8, 60), standard("#f5d773"), [0, -0.12, -5]);
        ring.rotation.x = Math.PI / 2;
        ring.scale.z = 0.72;
        for (const side of [-1, 1]) {
          const post = cylinder(scene, 0.48, 0.65, 6, side < 0 ? "#ff9e4c" : "#44c9e7", [side * 10, 2.65, -7], 8);
          cone(scene, 0.8, 1.3, "#ffe47c", [side * 10, 6.3, -7]);
          box(scene, [0.24, 5, 0.25], "#eff8ef", [side * 10, 2.8, -7]);
        }
        for (let index = 0; index < 8; index += 1) {
          const flag = box(scene, [1.5, 0.9, 0.06], index % 2 ? "#ff9254" : "#4fd9e8", [-7 + index * 2, 5.7, -17]);
          animated.push(flag);
        }
        const opponent = character("#327fa0", "#56d8e8");
        opponent.position.set(0, 0, -8.3);
        rival = opponent;
        actors.battle = character("#bb6a42", "#ffe078");
      }

      const actor = actors[mode];
      if (!actor) throw new Error(`Could not create the ${mode} player scene.`);

      const updateScene = (time: number) => {
        const amount = progressRef.current / 100;
        if (mode === "tower") {
          const angle = amount * Math.PI * 10;
          actor.position.set(Math.cos(angle) * 1.7, 0.8 + amount * 14 + (playingRef.current ? Math.abs(Math.sin(time * 8)) * 0.38 : 0), Math.sin(angle) * 1.7 - 4);
          camera!.position.set(actor.position.x + 11, actor.position.y + 6, actor.position.z + 16);
          camera!.lookAt(actor.position.x, actor.position.y - 1, actor.position.z - 3);
        } else {
          const runDistance = mode === "dungeon" ? 38 : mode === "treasure" ? 18 : mode === "battle" ? 9 : 26;
          actor.position.set(
            mode === "space" ? Math.sin(amount * Math.PI * 4) * 1.8 : Math.sin(amount * Math.PI * 5) * 0.85,
            mode === "parkour" && playingRef.current ? Math.abs(Math.sin(time * 4.5)) * 0.72 : 0,
            6 - amount * runDistance,
          );
          camera!.position.set(actor.position.x * 0.28, 5.1 + (mode === "parkour" ? actor.position.y * 0.3 : 0), actor.position.z + 13);
          camera!.lookAt(actor.position.x * 0.45, 1.5 + actor.position.y * 0.4, actor.position.z - 4);
        }
        if (rival && mode === "battle") {
          rival.position.z = -8.3 + amount * 2.2;
          rival.rotation.y = Math.sin(time * 0.6) * 0.06;
        }
        if (rival && mode === "zombie") {
          rival.position.x = 1.2 + Math.sin(time * 1.6) * 0.35;
          rival.rotation.y = Math.sin(time * 0.7) * 0.25;
        }
        for (const [index, object] of animated.entries()) {
          if (object instanceof THREE.Light) {
            if (mode === "dungeon" && !reducedMotion) {
              object.intensity = 5.5 + Math.sin(time * 7 + index) * 1.5;
            }
          } else if (!reducedMotion) {
            if (mode === "treasure" && index < 9) object.rotation.y = time * 1.4 + index;
            else object.rotation.y += 0.002 + (index % 3) * 0.0006;
          }
        }
      };

      clock = new THREE.Clock();
      const render = () => {
        if (disposed || !renderer || !scene || !camera) return;
        updateScene(reducedMotion ? 0 : clock!.getElapsedTime());
        renderer.render(scene, camera);
      };
      const renderLoop = () => {
        if (disposed || document.hidden) return;
        render();
        if (!reducedMotion) frame = window.requestAnimationFrame(renderLoop);
      };
      const resize = () => {
        if (!renderer || !camera || !host.clientWidth || !host.clientHeight) return;
        renderer.setSize(host.clientWidth, host.clientHeight);
        camera.aspect = host.clientWidth / host.clientHeight;
        camera.updateProjectionMatrix();
        render();
      };
      const onVisibilityChange = () => {
        window.cancelAnimationFrame(frame);
        if (!document.hidden && !reducedMotion) frame = window.requestAnimationFrame(renderLoop);
      };
      const onContextLost = (event: Event) => {
        event.preventDefault();
        setSceneError("3D scene paused because the graphics context was lost.");
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      document.addEventListener("visibilitychange", onVisibilityChange);
      renderCurrentRef.current = render;
      loaded = true;
      setSceneError("");
      setSceneLoaded(true);
      window.clearTimeout(loadingTimeout);
      resize();
      renderLoop();
      return () => {
        renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
        document.removeEventListener("visibilitychange", onVisibilityChange);
      };
    };

    loadingTimeout = window.setTimeout(() => {
      if (disposed || loaded) return;
      loaded = true;
      renderer?.domElement.remove();
      setSceneLoaded(true);
      setSceneError("3D scene took too long to load; showing the local artwork instead.");
    }, 12000);

    let cleanupListeners: (() => void) | undefined;
    void initialize()
      .then((cleanup) => {
        cleanupListeners = cleanup;
        loaded = true;
        window.clearTimeout(loadingTimeout);
      })
      .catch((error: unknown) => {
        if (disposed) return;
        loaded = true;
        window.clearTimeout(loadingTimeout);
        renderer?.domElement.remove();
        setSceneLoaded(true);
        setSceneError(
          error instanceof Error
            ? `3D scene unavailable: ${error.message}`
            : "3D scene unavailable in this browser.",
        );
      });

    return () => {
      disposed = true;
      cleanupListeners?.();
      window.clearTimeout(loadingTimeout);
      renderCurrentRef.current = () => {};
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      for (const item of geometries) item.dispose();
      for (const item of materials) item.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, [mode]);

  return (
    <div ref={hostRef} className={`procedural-world procedural-world--${mode}`}>
      <div className="procedural-world-loading" data-loaded={sceneLoaded}>
        <span />
      </div>
      {mode === "dungeon" && <DungeonKenneyAssets progress={progress} />}
      {sceneError && (
        <div className="procedural-world-error" role="status">
          {sceneError}
        </div>
      )}
    </div>
  );
}

export { fallbackArt, type WorldMode };
