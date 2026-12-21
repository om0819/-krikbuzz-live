import { z } from "zod";
import { idSchema } from "./match.js";

export const extraTypeSchema = z.enum(["wide", "no_ball", "bye", "leg_bye", "penalty"]);
export type ExtraType = z.infer<typeof extraTypeSchema>;

export const dismissalKindSchema = z.enum([
  "bowled",
  "caught",
  "lbw",
  "run_out",
  "stumped",
  "hit_wicket",
  "retired_out",
  "obstructing_the_field",
  "timed_out",
  "handled_the_ball",
]);
export type DismissalKind = z.infer<typeof dismissalKindSchema>;

export const wicketSchema = z.object({
  kind: dismissalKindSchema,
  playerOutId: idSchema,
  fielderId: idSchema.optional(),
});
export type Wicket = z.infer<typeof wicketSchema>;

export const ballSchema = z
  .object({
    id: idSchema,
    matchId: idSchema,
    innings: z.number().int().min(1).max(4),
    /** Zero-based over number (the first over is 0). */
    over: z.number().int().min(0),
    /** One-based delivery sequence within the over, including illegal deliveries. */
    delivery: z.number().int().min(1).max(20),
    batterId: idSchema,
    nonStrikerId: idSchema,
    bowlerId: idSchema,
    runsOffBat: z.number().int().min(0).max(7),
    extras: z
      .object({
        type: extraTypeSchema,
        runs: z.number().int().min(0).max(7),
      })
      .nullable(),
    wicket: wicketSchema.nullable(),
    recordedAt: z.iso.datetime({ offset: true }),
  })
  .refine((ball) => ball.batterId !== ball.nonStrikerId, {
    message: "Batter and non-striker must be different players",
    path: ["nonStrikerId"],
  });
export type Ball = z.infer<typeof ballSchema>;

export function isLegalDelivery(ball: Pick<Ball, "extras">): boolean {
  return ball.extras?.type !== "wide" && ball.extras?.type !== "no_ball";
}

export function totalRuns(ball: Pick<Ball, "runsOffBat" | "extras">): number {
  return ball.runsOffBat + (ball.extras?.runs ?? 0);
}
