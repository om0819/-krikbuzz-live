import { Panel } from "@/components/panel";

const deliveries = [1, 2, 3, 4, 5, 6];

export function BallByBallPanel() {
  return (
    <Panel id="ball-by-ball" title="Ball by ball" eyebrow="This over">
      <ol aria-label="Deliveries this over" className="flex flex-wrap gap-2">
        {deliveries.map((delivery) => (
          <li
            key={delivery}
            className="flex size-11 items-center justify-center rounded-full border-2 border-dashed border-border font-display text-sm font-semibold text-muted-foreground"
          >
            <span className="sr-only">Delivery {delivery}: not bowled</span>
            <span aria-hidden="true">{delivery}</span>
          </li>
        ))}
      </ol>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Each delivery is pushed to this panel the instant it is recorded.
      </p>
    </Panel>
  );
}
