type Theme = "light" | "dark";

/**
 * Changes between the light and the dark theme. `page.js` does the work, so the
 * button also works in plain HTML. It has both names, and the style sheet shows
 * the one that fits the present theme.
 */
export function ThemeButton({
  labels,
  showLabel = false,
}: {
  /** What the button does: the name of the theme that it selects. */
  labels: Readonly<Record<Theme, string>>;
  /** Shows the label after the symbol, as in the menu of the header. */
  showLabel?: boolean;
}) {
  return (
    <button
      type="button"
      className={showLabel ? "xila-menu-item" : "xila-icon-button"}
      data-xila-theme
    >
      {(["dark", "light"] as const).map((theme) => (
        <span
          key={theme}
          data-select={theme}
          title={showLabel ? undefined : labels[theme]}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <circle
              cx="10"
              cy="10"
              r="7.25"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
          </svg>
          <span className={showLabel ? undefined : "xila-hidden"}>
            {labels[theme]}
          </span>
        </span>
      ))}
    </button>
  );
}
