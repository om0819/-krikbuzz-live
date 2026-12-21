import { BallByBallPanel } from "@/components/ball-by-ball-panel";
import { LiveMatchesPanel } from "@/components/live-matches-panel";
import { Scoreboard } from "@/components/scoreboard";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 md:px-6 md:py-12">
        <section aria-labelledby="match-centre-heading" className="flex flex-col gap-3">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Match centre</p>
          <h1
            id="match-centre-heading"
            className="font-display text-4xl font-bold uppercase leading-none text-balance md:text-6xl"
          >
            Every ball, the moment it lands.
          </h1>
          <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">
            Krikbuzz Live streams scores and ball-by-ball updates from the ground to your screen in real time.
            Live coverage switches on here as soon as a match starts.
          </p>
        </section>

        <Scoreboard />

        <div className="grid gap-6 md:grid-cols-2">
          <LiveMatchesPanel />
          <BallByBallPanel />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
