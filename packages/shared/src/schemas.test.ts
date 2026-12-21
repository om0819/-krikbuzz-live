import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ballEventSchema,
  ballSchema,
  healthResponseSchema,
  isLegalDelivery,
  matchSchema,
  totalRuns,
} from "./index.js";

const validBall = {
  id: "ball-1",
  matchId: "match-1",
  innings: 1,
  over: 0,
  delivery: 1,
  batterId: "p1",
  nonStrikerId: "p2",
  bowlerId: "p12",
  runsOffBat: 4,
  extras: null,
  wicket: null,
  recordedAt: "2026-12-21T10:00:00.000Z",
};

describe("matchSchema", () => {
  const validMatch = {
    id: "match-1",
    title: "India vs Australia, 1st T20I",
    format: "T20",
    status: "scheduled",
    venue: "Wankhede Stadium, Mumbai",
    startTime: "2026-12-21T14:00:00+05:30",
    homeTeam: { id: "ind", name: "India", shortName: "IND" },
    awayTeam: { id: "aus", name: "Australia", shortName: "AUS" },
    currentInnings: null,
  };

  it("accepts a valid match", () => {
    assert.equal(matchSchema.safeParse(validMatch).success, true);
  });

  it("rejects identical home and away teams", () => {
    const result = matchSchema.safeParse({ ...validMatch, awayTeam: validMatch.homeTeam });
    assert.equal(result.success, false);
  });

  it("rejects an unknown format", () => {
    assert.equal(matchSchema.safeParse({ ...validMatch, format: "T5" }).success, false);
  });
});

describe("ballSchema", () => {
  it("accepts a valid ball", () => {
    assert.equal(ballSchema.safeParse(validBall).success, true);
  });

  it("rejects the same player as batter and non-striker", () => {
    assert.equal(ballSchema.safeParse({ ...validBall, nonStrikerId: "p1" }).success, false);
  });

  it("computes legality and total runs", () => {
    const wide = { ...validBall, runsOffBat: 0, extras: { type: "wide" as const, runs: 1 } };
    assert.equal(isLegalDelivery(validBall), true);
    assert.equal(isLegalDelivery(wide), false);
    assert.equal(totalRuns(validBall), 4);
    assert.equal(totalRuns(wide), 1);
  });
});

describe("ballEventSchema", () => {
  const base = {
    eventId: "evt-1",
    matchId: "match-1",
    sequence: 1,
    occurredAt: "2026-12-21T10:00:01.000Z",
  };

  it("accepts each event variant", () => {
    assert.equal(ballEventSchema.safeParse({ ...base, type: "ball.recorded", ball: validBall }).success, true);
    assert.equal(ballEventSchema.safeParse({ ...base, type: "ball.corrected", ball: validBall }).success, true);
    assert.equal(ballEventSchema.safeParse({ ...base, type: "ball.undone", ballId: "ball-1" }).success, true);
  });

  it("rejects a recorded event without a ball", () => {
    assert.equal(ballEventSchema.safeParse({ ...base, type: "ball.recorded" }).success, false);
  });
});

describe("healthResponseSchema", () => {
  it("only accepts status ok", () => {
    assert.equal(healthResponseSchema.safeParse({ status: "ok" }).success, true);
    assert.equal(healthResponseSchema.safeParse({ status: "down" }).success, false);
  });
});
