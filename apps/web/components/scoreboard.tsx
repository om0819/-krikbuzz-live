const columns = ["Runs", "Wkts", "Overs"] as const;
const rows = ["Batting", "Bowling"] as const;

export function Scoreboard() {
  return (
    <section
      aria-labelledby="scoreboard-heading"
      className="overflow-hidden rounded-lg bg-scoreboard text-scoreboard-foreground"
    >
      <div className="flex items-center justify-between gap-4 border-b border-scoreboard-foreground/15 px-4 py-3 md:px-6">
        <h2 id="scoreboard-heading" className="font-display text-lg font-semibold uppercase tracking-widest">
          Scoreboard
        </h2>
        <p className="flex items-center gap-2 text-sm text-scoreboard-foreground/70">
          <span aria-hidden="true" className="size-2 rounded-full bg-scoreboard-foreground/40" />
          Awaiting first ball
        </p>
      </div>

      <table className="w-full table-fixed font-display">
        <caption className="sr-only">Current match score. No match is in progress.</caption>
        <thead>
          <tr className="text-left text-xs uppercase tracking-widest text-scoreboard-foreground/60">
            <th scope="col" className="w-2/5 px-4 py-3 font-medium md:px-6">
              Team
            </th>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-2 py-3 text-right font-medium md:px-6">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row} className="border-t border-scoreboard-foreground/10">
              <th scope="row" className="px-4 py-4 text-left text-xl font-semibold uppercase md:px-6 md:text-3xl">
                {row}
              </th>
              {columns.map((column) => (
                <td
                  key={column}
                  className="px-2 py-4 text-right text-3xl font-bold tabular-nums text-scoreboard-foreground/40 md:px-6 md:text-5xl"
                >
                  <span aria-label="no data">{"--"}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
