type Theme = "light" | "dark";
/**
 * Changes between the light and the dark theme. `page.js` does the work, so the
 * button also works in plain HTML. It has both names, and the style sheet shows
 * the one that fits the present theme.
 */
export declare function ThemeButton({ labels, showLabel, }: {
    /** What the button does: the name of the theme that it selects. */
    labels: Readonly<Record<Theme, string>>;
    /** Shows the label after the symbol, as in the menu of the header. */
    showLabel?: boolean;
}): import("react").JSX.Element;
export {};
