import { Panel } from "@/components/panel";

export function LiveMatchesPanel() {
  return (
    <Panel id="live-matches" title="Live matches" eyebrow="Now playing">
      <div className="flex flex-col items-start gap-2 rounded-md border border-dashed border-border p-6">
        <p className="font-medium">No matches in progress</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Live fixtures will appear here with real-time scores once the feed is connected.
        </p>
      </div>
    </Panel>
  );
}
