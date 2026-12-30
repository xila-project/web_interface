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
export declare function Squares({ groups, rows, }: {
    groups: readonly SquareGroup[];
    rows: number;
}): import("react").JSX.Element;
