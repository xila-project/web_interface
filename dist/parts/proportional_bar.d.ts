/** `signal` is for the part that is active or that changes. */
export type Tone = "signal" | "strong" | "quiet" | "free";
export interface Part {
    readonly name: string;
    /** In any unit. The bar compares it with the other parts. */
    readonly share: number;
    readonly tone: Tone;
}
/** A bar in which each part has its real share of the width. */
export declare function ProportionalBar({ parts }: {
    parts: readonly Part[];
}): import("react").JSX.Element;
export interface LegendEntry {
    readonly name: string;
    readonly value?: string | undefined;
    readonly tone: Tone;
}
/** One entry can name several parts of the bar, if they have the same tone. */
export declare function ProportionalBarLegend({ entries, }: {
    entries: readonly LegendEntry[];
}): import("react").JSX.Element;
