import type { CSSProperties } from "react";

import type { Tone } from "./proportional_bar.tsx";

export interface SquareGroup {
  readonly name: string;
  readonly count: number;
  readonly tone: Tone;
}

/**
 * Groups of equal squares in columns, with an empty column between two groups.
 * They fill the width. The text of the page must say the numbers.
 */
export function Squares({
  groups,
  rows,
}: {
  groups: readonly SquareGroup[];
  rows: number;
}) {
  const columns = groups.reduce(
    (sum, { count }) => sum + Math.ceil(count / rows) + 1,
    -1,
  );
  const size = (width: number, height: number) =>
    ({ "--width": width, "--height": height }) as CSSProperties;
  return (
    <div className="xila-squares" aria-hidden="true">
      <div style={{ "--columns": columns, "--rows": rows } as CSSProperties}>
        {groups.map(({ name, count, tone }) => (
          <div key={name}>
            <span
              data-tone={tone}
              style={size(Math.floor(count / rows), rows)}
            />
            {count % rows > 0 && (
              <span data-tone={tone} style={size(1, count % rows)} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
