import { z } from "zod";

export const idSchema = z.string().trim().min(1).max(128);

export const matchFormatSchema = z.enum(["T10", "T20", "ODI", "TEST"]);
export type MatchFormat = z.infer<typeof matchFormatSchema>;

export const matchStatusSchema = z.enum([
  "scheduled",
  "live",
  "innings_break",
  "completed",
  "abandoned",
]);
export type MatchStatus = z.infer<typeof matchStatusSchema>;

export const teamSchema = z.object({
  id: idSchema,
  name: z.string().trim().min(1).max(100),
  shortName: z.string().trim().min(2).max(5),
});
export type Team = z.infer<typeof teamSchema>;

export const matchSchema = z
  .object({
    id: idSchema,
    title: z.string().trim().min(1).max(200),
    format: matchFormatSchema,
    status: matchStatusSchema,
    venue: z.string().trim().min(1).max(200),
    startTime: z.iso.datetime({ offset: true }),
    homeTeam: teamSchema,
    awayTeam: teamSchema,
    currentInnings: z.number().int().min(1).max(4).nullable(),
  })
  .refine((match) => match.homeTeam.id !== match.awayTeam.id, {
    message: "A match requires two different teams",
    path: ["awayTeam", "id"],
  });
export type Match = z.infer<typeof matchSchema>;
