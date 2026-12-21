# Data flow

> Status: Phase 0. Only `GET /api/health` and the Socket.IO server bootstrap exist. The flow below is the
> target design that later phases implement; contracts already live in `@krikbuzz/shared`.

## Ball lifecycle

```
Scorer / feed ──HTTP──▶ API ──validate (ballSchema)──▶ persist (PostgreSQL, planned)
                                     │
                                     ▼
                       build BallEvent (ballEventSchema)
                                     │
                     Socket.IO emit "ball:event" to room "match:{matchId}"
                                     │
                                     ▼
                         Web clients subscribed to the match
```

1. **Ingest.** A delivery arrives at the API. The body is parsed with `ballSchema`; invalid input is rejected
   with a 4xx response and never reaches storage.
2. **Persist.** The ball is written to the database (planned) and assigned the next per-match `sequence` number.
3. **Publish.** The API wraps the change in a `BallEvent`:
   - `ball.recorded` — a new delivery
   - `ball.corrected` — an existing delivery was amended (full replacement `ball`)
   - `ball.undone` — the last delivery was removed (`ballId` only)
4. **Fan-out.** The event is emitted on `SOCKET_EVENTS.ballEvent` (`"ball:event"`) to the room
   `matchRoom(matchId)` (`"match:{id}"`). With multiple API instances, a Redis adapter (planned) relays events.
5. **Consume.** Clients validate each event with `ballEventSchema`, apply it in `sequence` order, and refetch
   match state over HTTP if they detect a gap.

## Health

```
Client / load balancer ──GET /api/health──▶ API ──▶ 200 { "status": "ok" }
```

## Configuration flow

Environment variables → `loadConfig()` (Zod) → typed `AppConfig`. The process exits on invalid configuration
rather than starting with unsafe defaults.
