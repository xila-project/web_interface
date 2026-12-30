type Theme = "light" | "dark";
/** Changes between the light and the dark theme. */
export declare function ThemeButton({ labels, className, }: {
    /** What the button does: the name of the theme that it selects. */
    labels: Readonly<Record<Theme, string>>;
    className?: string;
}): import("react").JSX.Element;
export {};
