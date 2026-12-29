"use client";

import Image from "next/image";
import type { PlayableModeId } from "@/lib/modes";
import ProceduralWorldScene, {
  fallbackArt,
} from "@/components/procedural-world-scene";

type WorldSceneProps = {
  mode: Exclude<PlayableModeId, "racing">;
  progress: number;
  playing: boolean;
};

export default function WorldScene({ mode, progress, playing }: WorldSceneProps) {
  return (
    <div className={`world-scene world-scene--${mode}`}>
      <Image
        className="world-scene-art"
        src={fallbackArt[mode]}
        alt=""
        fill
        sizes="100vw"
      />
      <ProceduralWorldScene mode={mode} progress={progress} playing={playing} />
      <div className="world-scene-shade" />
      <div className="world-scene-vignette" />
    </div>
  );
}
