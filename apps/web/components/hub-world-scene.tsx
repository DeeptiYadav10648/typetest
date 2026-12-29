"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type * as Three from "three";

const HubKenneyAssets = dynamic(() => import("@/components/hub-kenney-assets"), {
  ssr: false,
  loading: () => null,
});

export default function HubWorldScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [sceneError, setSceneError] = useState("");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let frame = 0;
    let renderer: Three.WebGLRenderer | undefined;
    let scene: Three.Scene | undefined;
    let resizeObserver: ResizeObserver | undefined;
    const geometries = new Set<Three.BufferGeometry>();
    const materials = new Set<Three.Material>();
    const floaters: Array<{ object: Three.Object3D; baseY: number; phase: number }> = [];

    const initialize = async () => {
      const THREE = await import("three");
      if (disposed) return;

      const lowPower =
        (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
        ("deviceMemory" in navigator &&
          typeof navigator.deviceMemory === "number" &&
          navigator.deviceMemory <= 4);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      scene = new THREE.Scene();
      scene.background = new THREE.Color("#83d8fa");
      scene.fog = new THREE.Fog("#a9e2fa", 21, 52);

      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 6.3, 20);
      camera.lookAt(0, 2.5, 0);

      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: !lowPower,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.4));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.shadowMap.enabled = false;
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.appendChild(renderer.domElement);

      const addGeometry = <T extends Three.BufferGeometry>(geometry: T) => {
        geometries.add(geometry);
        return geometry;
      };
      const addMaterial = <T extends Three.Material>(material: T) => {
        materials.add(material);
        return material;
      };
      const standard = (color: string, roughness = 0.72, metalness = 0) =>
        addMaterial(new THREE.MeshStandardMaterial({ color, roughness, metalness }));
      const mesh = (
        geometry: Three.BufferGeometry,
        material: Three.Material,
        position: [number, number, number],
        parent: Three.Object3D = scene!,
      ) => {
        const object = new THREE.Mesh(addGeometry(geometry), material);
        object.position.set(...position);
        parent.add(object);
        return object;
      };
      const box = (
        size: [number, number, number],
        color: string,
        position: [number, number, number],
        parent: Three.Object3D = scene!,
      ) => mesh(new THREE.BoxGeometry(...size), standard(color), position, parent);
      const sphere = (
        radius: number,
        color: string,
        position: [number, number, number],
        parent: Three.Object3D = scene!,
      ) => mesh(new THREE.SphereGeometry(radius, 18, 14), standard(color), position, parent);

      scene.add(new THREE.HemisphereLight("#eafaff", "#428297", 2.2));
      const sun = new THREE.DirectionalLight("#fff1c2", 3.2);
      sun.position.set(-8, 16, 10);
      scene.add(sun);
      const fill = new THREE.DirectionalLight("#53d9ff", 1.6);
      fill.position.set(10, 8, -8);
      scene.add(fill);

      const cloudMaterial = standard("#f4fcff", 1);
      for (const [x, y, z, scale] of [
        [-8, 7, -9, 1.45],
        [8, 9, -13, 1.1],
        [-10, 11, -20, 1.7],
        [10, 6, -24, 1.3],
      ]) {
        const cloud = new THREE.Group();
        for (const [offsetX, offsetY, radius] of [
          [-0.85, 0, 0.72],
          [0, 0.28, 0.92],
          [0.9, 0.03, 0.62],
        ] as const) {
          const puff = mesh(
            new THREE.SphereGeometry(radius, 14, 10),
            cloudMaterial,
            [offsetX, offsetY, 0],
            cloud,
          );
          puff.scale.set(1.25, 0.72, 0.76);
        }
        cloud.position.set(x, y, z);
        cloud.scale.setScalar(scale);
        scene.add(cloud);
        floaters.push({ object: cloud, baseY: y, phase: x });
      }

      const island = (
        x: number,
        y: number,
        z: number,
        radius: number,
        topColor: string,
        rockColor: string,
      ) => {
        const group = new THREE.Group();
        const top = mesh(
          new THREE.CylinderGeometry(radius, radius * 0.66, 0.72, 9),
          standard(topColor),
          [0, 0, 0],
          group,
        );
        top.position.y = 0.34;
        const underside = mesh(
          new THREE.ConeGeometry(radius * 0.71, radius * 1.05, 8),
          standard(rockColor),
          [0, -0.48, 0],
          group,
        );
        underside.rotation.x = Math.PI;
        for (let index = 0; index < 5; index += 1) {
          const angle = (index / 5) * Math.PI * 2;
          const rock = mesh(
            new THREE.DodecahedronGeometry(0.44 + (index % 2) * 0.12, 0),
            standard(rockColor),
            [Math.cos(angle) * radius * 0.78, -0.25, Math.sin(angle) * radius * 0.78],
            group,
          );
          rock.scale.set(1, 0.8, 0.9);
        }
        group.position.set(x, y, z);
        scene!.add(group);
        return group;
      };

      const mainIsland = island(0, -1.3, -2.1, 7.7, "#4cb978", "#78543e");
      const leftIsland = island(-7, 2.8, -6.3, 2.55, "#79c95d", "#755541");
      const rightIsland = island(7.2, 3.9, -9, 2.15, "#52b98b", "#725039");
      floaters.push(
        { object: leftIsland, baseY: 2.8, phase: 0.6 },
        { object: rightIsland, baseY: 3.9, phase: 2.1 },
      );

      for (const [x, z, scale] of [
        [-5.4, -2.1, 0.7],
        [5.2, -2.8, 0.9],
        [-6.5, -3.5, 0.55],
        [6.6, -4, 0.68],
      ]) {
        const trunk = new THREE.Group();
        mesh(
          new THREE.CylinderGeometry(0.12, 0.19, 1.15, 7),
          standard("#785137"),
          [0, 0.58, 0],
          trunk,
        );
        mesh(
          new THREE.DodecahedronGeometry(0.78, 1),
          standard(x < 0 ? "#65c768" : "#44ad81"),
          [0, 1.48, 0],
          trunk,
        );
        trunk.position.set(x, -0.72, z);
        trunk.scale.setScalar(scale);
        mainIsland.add(trunk);
      }

      const castle = new THREE.Group();
      const stone = standard("#f7d69b");
      const stoneLight = standard("#ffe8b6");
      const roof = standard("#df6943", 0.48);
      const windowMaterial = addMaterial(
        new THREE.MeshStandardMaterial({
          color: "#fff0a8",
          emissive: "#ffb947",
          emissiveIntensity: 1.4,
        }),
      );
      mesh(new THREE.BoxGeometry(4.2, 3, 2.7), stone, [0, 1.88, 0], castle);
      const gate = mesh(new THREE.BoxGeometry(0.9, 1.55, 0.14), standard("#734b43"), [0, 1.08, 1.38], castle);
      gate.geometry.translate(0, 0.76, 0);
      for (const side of [-1, 1]) {
        const tower = new THREE.Group();
        mesh(new THREE.CylinderGeometry(0.64, 0.72, 3.6, 10), stoneLight, [0, 1.8, 0], tower);
        mesh(new THREE.ConeGeometry(0.8, 1.45, 9), roof, [0, 4.1, 0], tower);
        mesh(new THREE.BoxGeometry(0.24, 0.52, 0.09), windowMaterial, [0, 2.3, 0.68], tower);
        tower.position.set(side * 2.35, 0, 0.28);
        castle.add(tower);
      }
      mesh(new THREE.ConeGeometry(0.34, 0.72, 4), roof, [0, 3.75, -0.04], castle);
      mesh(new THREE.BoxGeometry(0.26, 0.62, 0.08), windowMaterial, [0, 2.38, 1.4], castle);
      castle.position.set(-2.65, -0.72, -4.35);
      mainIsland.add(castle);

      const pathPoints = [
        new THREE.Vector3(-5.7, 0.76, 3.2),
        new THREE.Vector3(-3.5, 0.78, 2.1),
        new THREE.Vector3(-1.3, 0.8, 2.9),
        new THREE.Vector3(1.2, 0.82, 1.9),
        new THREE.Vector3(3.7, 0.83, 2.55),
        new THREE.Vector3(5.7, 0.84, 0.5),
        new THREE.Vector3(3.5, 0.85, -1.2),
      ];
      const trackCurve = new THREE.CatmullRomCurve3(pathPoints);
      mesh(
        new THREE.TubeGeometry(trackCurve, 80, 0.46, 10, false),
        standard("#34475b", 0.8),
        [0, 0, 0],
        mainIsland,
      );
      mesh(
        new THREE.TubeGeometry(trackCurve, 80, 0.035, 6, false),
        addMaterial(new THREE.MeshBasicMaterial({ color: "#fff3bb" })),
        [0, 0.2, 0],
        mainIsland,
      );

      const mascot = new THREE.Group();
      const body = new THREE.Group();
      mesh(new THREE.CapsuleGeometry(0.54, 0.9, 6, 10), standard("#087dc0", 0.38, 0.08), [0, 1.05, 0], body);
      mesh(new THREE.SphereGeometry(0.67, 20, 16), standard("#f8fdff", 0.34), [0, 2.1, 0], body);
      sphere(0.085, "#16334b", [-0.23, 2.16, 0.59], body);
      sphere(0.085, "#16334b", [0.23, 2.16, 0.59], body);
      mesh(new THREE.TorusGeometry(0.13, 0.035, 7, 14, Math.PI), standard("#ff835d"), [0, 1.91, 0.63], body).rotation.z = Math.PI;
      mesh(new THREE.BoxGeometry(1.3, 0.3, 0.18), standard("#ff9848", 0.42), [0, 1.44, 0.03], body).rotation.z = -0.12;
      for (const side of [-1, 1]) {
        const arm = mesh(
          new THREE.CapsuleGeometry(0.14, 0.52, 4, 8),
          standard("#f8fdff"),
          [side * 0.72, 1.2, 0],
          body,
        );
        arm.rotation.z = side * 0.45;
        const foot = mesh(
          new THREE.SphereGeometry(0.24, 14, 10),
          standard("#ff9848"),
          [side * 0.34, 0.26, 0.13],
          body,
        );
        foot.scale.set(1.2, 0.68, 1.35);
      }
      mascot.add(body);
      mascot.position.set(2.6, -0.66, 1.35);
      mascot.scale.setScalar(0.9);
      mainIsland.add(mascot);
      floaters.push({ object: mascot, baseY: -0.66, phase: 1.7 });

      const gemMaterial = addMaterial(
        new THREE.MeshStandardMaterial({
          color: "#5aeaff",
          emissive: "#21bfff",
          emissiveIntensity: 0.9,
          metalness: 0.42,
          roughness: 0.2,
        }),
      );
      for (const [x, y, z] of [[-5.3, 0.3, -0.4], [5.4, 0.65, -1], [0.2, 2, -6.1]]) {
        const gem = mesh(new THREE.OctahedronGeometry(0.42), gemMaterial, [x, y, z]);
        gem.rotation.z = 0.25;
        floaters.push({ object: gem, baseY: y, phase: x });
      }

      const ring = mesh(
        new THREE.TorusGeometry(2.05, 0.04, 8, 64),
        addMaterial(new THREE.MeshBasicMaterial({ color: "#ffe56c" })),
        [2.6, 1.85, 1.35],
      );
      ring.rotation.x = Math.PI / 2.5;
      const orbit = new THREE.Group();
      orbit.position.copy(ring.position);
      ring.position.set(0, 0, 0);
      orbit.add(ring);
      scene.add(orbit);

      const clock = new THREE.Clock();
      const renderFrame = () => {
        if (disposed || !renderer || !scene) return;
        const time = reduceMotion ? 0 : clock.getElapsedTime();
        if (!reduceMotion) {
          for (const floater of floaters) {
            floater.object.position.y =
              floater.baseY + Math.sin(time * 0.72 + floater.phase) * 0.16;
          }
          orbit.rotation.y = time * 0.24;
          mascot.rotation.y = Math.sin(time * 0.55) * 0.09;
        }
        renderer.render(scene, camera);
        if (!reduceMotion && !document.hidden) {
          frame = window.requestAnimationFrame(renderFrame);
        }
      };
      const resize = () => {
        if (!renderer || !host.clientWidth || !host.clientHeight) return;
        renderer.setSize(host.clientWidth, host.clientHeight);
        camera.aspect = host.clientWidth / host.clientHeight;
        camera.updateProjectionMatrix();
        if (reduceMotion) renderer.render(scene!, camera);
      };
      const onVisibilityChange = () => {
        if (document.hidden) {
          window.cancelAnimationFrame(frame);
        } else if (!reduceMotion) {
          frame = window.requestAnimationFrame(renderFrame);
        }
      };
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      document.addEventListener("visibilitychange", onVisibilityChange);
      resize();
      renderFrame();

      return () => document.removeEventListener("visibilitychange", onVisibilityChange);
    };

    let cleanupVisibility: (() => void) | undefined;
    void initialize()
      .then((cleanup) => {
        cleanupVisibility = cleanup;
      })
      .catch((error: unknown) => {
        if (disposed) return;
        setSceneError(
          error instanceof Error
            ? `3D world preview unavailable: ${error.message}`
            : "3D world preview is unavailable in this browser.",
        );
      });

    return () => {
      disposed = true;
      cleanupVisibility?.();
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <>
      <div
        className="hub-world-scene"
        ref={hostRef}
        role="img"
        aria-label="A 3D floating island with a castle, glowing gems, and a friendly typing mascot"
      >
        <div className="hub-world-fallback" aria-hidden="true">
          <span className="fallback-island fallback-island-main" />
          <span className="fallback-castle"><i /><i /><b /></span>
          <span className="fallback-mascot"><i /><i /><b /></span>
        </div>
        <HubKenneyAssets />
      </div>
      {sceneError && <span className="hub-world-error" role="status" aria-live="polite">{sceneError}</span>}
    </>
  );
}
