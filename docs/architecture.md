# Initial architecture

## Current boundary

The current release slice is a browser-only solo experience. All eight game modes compute progress locally and do not send keystrokes or scores to a service. Personal records are held in page state only; lobby codes are visual previews and do not connect players. The landing page does not show fabricated population counts. `docker-compose.yml` and the Prisma schema prepare development infrastructure; they are not wired to a running API yet.

## Intended components

- **Web:** Next.js App Router, typed React, local mode artwork, and procedural Three.js scenes for the hub, racing, Tower Ball, Dungeon Escape, Space Blaster, Zombie Survival, Parkour Dash, Treasure Hunt, and Classic Type Battle.
- **Game rules:** `apps/web/lib/typing-engine.ts` owns reusable word validation and score calculations; `apps/web/lib/game-content.ts` provides each solo mode's prompt sequence.
- **API:** versioned REST for identity, profiles, lobbies, matches, and results.
- **Realtime:** Socket.IO gateway for room lifecycle and throttled progress snapshots.
- **Persistence:** PostgreSQL via Prisma for accounts and completed match summaries.
- **Transient coordination:** Redis for matchmaking queues, lobby presence, and scaled Socket.IO room coordination.
- **Game audio:** one global mute state controls both mode-specific synthesized music and action sounds; Web Audio is initialized only after an explicit unmute gesture.

## REST boundary (planned)

| Endpoint | Purpose | Authentication |
| --- | --- | --- |
| `POST /api/v1/auth/register` | Create an account | Public |
| `POST /api/v1/auth/login` | Start a session | Public |
| `POST /api/v1/auth/refresh` | Rotate refresh credentials | Refresh token |
| `POST /api/v1/auth/logout` | Revoke refresh credentials | Authenticated |
| `GET /api/v1/users/me` | Read current profile | Authenticated |
| `PATCH /api/v1/users/me` | Update profile fields | Authenticated |
| `POST /api/v1/lobbies` | Create a lobby | Authenticated |
| `GET /api/v1/lobbies/:id` | Read lobby details | Public or invite access |
| `POST /api/v1/lobbies/:id/join` | Join a lobby | Authenticated |
| `POST /api/v1/matchmaking/join` | Enter the public queue | Authenticated |
| `POST /api/v1/matchmaking/cancel` | Leave the public queue | Authenticated |
| `GET /api/v1/matches/:id/results` | Read completed results | Authenticated |
| `GET /api/v1/leaderboards/global` | Read ranked results | Public |

The API is not implemented yet. Before enabling these routes, validate input, enforce authorization and rate limits, document response/error schemas in OpenAPI, and persist match summaries transactionally.

## Socket.IO event contract (planned)

All events carry a `requestId`; match updates additionally carry a monotonically increasing `sequence`. The server must validate room membership and event payloads. Clients report typing progress, never a winner or authoritative position.

| Direction | Event | Payload |
| --- | --- | --- |
| Client → server | `lobby:join` | `{ requestId, lobbyId, inviteToken? }` |
| Server → client | `lobby:state` | `{ requestId, lobbyId, status, players[] }` |
| Client → server | `match:ready` | `{ requestId, matchId }` |
| Server → room | `match:started` | `{ requestId, matchId, startedAt, challenge }` |
| Client → server | `match:progress` | `{ requestId, matchId, sequence, typedCharacters }` |
| Server → room | `match:progress` | `{ requestId, matchId, sequence, players[] }` |
| Server → room | `match:finished` | `{ requestId, matchId, results[] }` |
| Client ↔ server | `connection:heartbeat` | `{ requestId, sentAt }` |

Progress broadcasts should be throttled/batched. Reconnection must restore server-owned match state; Redis-backed coordination and idempotency are required before horizontal scaling. Authentication, authorization, rate limits, anti-cheat checks, reconnect handling, and server-authoritative results are prerequisites for production multiplayer.
