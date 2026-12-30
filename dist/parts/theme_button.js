import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Changes between the light and the dark theme. `page.js` does the work, so the
 * button also works in plain HTML. It has both names, and the style sheet shows
 * the one that fits the present theme.
 */
export function ThemeButton({ labels, showLabel = false, }) {
    return (_jsx("button", { type: "button", className: showLabel ? "xila-menu-item" : "xila-icon-button", "data-xila-theme": true, children: ["dark", "light"].map((theme) => (_jsxs("span", { "data-select": theme, title: showLabel ? undefined : labels[theme], children: [_jsxs("svg", { width: "18", height: "18", viewBox: "0 0 20 20", "aria-hidden": "true", children: [_jsx("circle", { cx: "10", cy: "10", r: "7.25", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }), _jsx("path", { d: "M10 2.75a7.25 7.25 0 0 1 0 14.5z", fill: "currentColor" })] }), _jsx("span", { className: showLabel ? undefined : "xila-hidden", children: labels[theme] })] }, theme))) }));
}
