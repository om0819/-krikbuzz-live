import { z } from "zod";
import { ballSchema } from "./ball.js";
import { idSchema } from "./match.js";

const ballEventBase = {
  eventId: idSchema,
  matchId: idSchema,
  /** Monotonically increasing per match; clients use it to detect gaps and reorder. */
  sequence: z.number().int().min(1),
  occurredAt: z.iso.datetime({ offset: true }),
};

export const ballEventSchema = z.discriminatedUnion("type", [
  z.object({
    ...ballEventBase,
    type: z.literal("ball.recorded"),
    ball: ballSchema,
  }),
  z.object({
    ...ballEventBase,
    type: z.literal("ball.corrected"),
    ball: ballSchema,
  }),
  z.object({
    ...ballEventBase,
    type: z.literal("ball.undone"),
    ballId: idSchema,
  }),
]);
export type BallEvent = z.infer<typeof ballEventSchema>;
export type BallEventType = BallEvent["type"];

export const SOCKET_EVENTS = {
  ballEvent: "ball:event",
} as const;

export function matchRoom(matchId: string): string {
  return `match:${matchId}`;
}
