/** `signal` is for the part that is active or that changes. */
export type Tone = "signal" | "strong" | "quiet" | "free";

export interface Part {
  readonly name: string;
  /** In any unit. The bar compares it with the other parts. */
  readonly share: number;
  readonly tone: Tone;
}

/** A bar in which each part has its real share of the width. */
export function ProportionalBar({ parts }: { parts: readonly Part[] }) {
  return (
    // A screen reader reads the legend.
    <div data-slot="proportional-bar" aria-hidden="true">
      {parts.map(({ name, share, tone }) => (
        <span key={name} data-tone={tone} style={{ flexGrow: share }} />
      ))}
    </div>
  );
}

export interface LegendEntry {
  readonly name: string;
  readonly value?: string | undefined;
  readonly tone: Tone;
}

/** One entry can name several parts of the bar, if they have the same tone. */
export function ProportionalBarLegend({
  entries,
}: {
  entries: readonly LegendEntry[];
}) {
  return (
    <ul data-slot="proportional-bar-legend">
      {entries.map(({ name, value, tone }) => (
        <li key={name} data-slot="proportional-bar-legend-entry">
          <span data-tone={tone} aria-hidden="true" />
          {name}{" "}
          {value !== undefined && (
            <span data-slot="proportional-bar-legend-value">{value}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
