# TypeTest

TypeTest is a responsive typing-powered game universe with eight playable solo worlds. Three.js procedurally builds the floating-island hub scene, the racing circuit, and a different 3D environment for each of the seven non-racing modes. Each world has a distinct synthesized soundtrack and contextual effects behind one global mute/unmute control.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. To validate the web app, run `npm run lint` and `npm run build`.

## Current implementation

- Responsive game hub with a procedural floating-island and castle scene, eight distinct mode cards, results, session-only personal records, and a practice profile.
- Type Racer: a procedural Three.js course with a third-person car, animated track scenery, WPM, accuracy, and progress.
- Tower Ball, Dungeon Escape, Space Blaster, Zombie Survival, Parkour Dash, Treasure Hunt, and Classic Type Battle: separate procedural Three.js environments with 20-word typing runs and mode-specific progress; Dungeon Escape and Zombie Survival use five-heart mistake penalties.
- Local lobby-code preview only. No real player counts or shared room state are shown.
- Eight original, procedurally synthesized background loops and mode-specific sound effects using the Web Audio API. Audio is muted by default until the player unmutes it.
- Prisma schema and local PostgreSQL/Redis service definitions are provided as foundation, not as a claim of a connected persistence layer.

## Not live yet

This is a local solo-play prototype, not the complete multiplayer product. Accounts, persistence, matchmaking, shared lobbies, live multiplayer, and global leaderboards are not implemented. Lobby codes, profile stats, and personal records are session-only previews; they do not connect to other players or persist after the session. The schema and protocol notes are starting points and require a running backend, migrations, authentication, and integration before production use.

## Architecture notes

- `apps/web` — Next.js App Router UI, solo typing engine, Three.js racing circuit, and procedural non-racing game worlds.
- `apps/web/lib/modes.ts` — eight mode definitions, solo player capacity, difficulty, and soundtrack palettes.
- `apps/web/lib/game-content.ts` — mode-specific 20-word solo challenges.
- `apps/web/lib/sound.ts` — global mute state, synthesized soundtrack scheduler, and mode-specific sound effects.
- `prisma/schema.prisma` — initial normalized PostgreSQL model.
- `docker-compose.yml` — local PostgreSQL and Redis services.
- `docs/architecture.md` — initial REST and Socket.IO contract and deployment decisions.
