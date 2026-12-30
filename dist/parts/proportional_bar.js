import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** A bar in which each part has its real share of the width. */
export function ProportionalBar({ parts }) {
    return (_jsx("div", { className: "xila-bar", "aria-hidden": "true", children: parts.map(({ name, share, tone }) => (_jsx("span", { "data-tone": tone, style: { flexGrow: share } }, name))) }));
}
/** One entry can name several parts of the bar, if they have the same tone. */
export function ProportionalBarLegend({ entries, }) {
    return (_jsx("ul", { className: "xila-bar-legend", children: entries.map(({ name, value, tone }) => (_jsxs("li", { children: [_jsx("span", { "data-tone": tone, "aria-hidden": "true" }), name, " ", value !== undefined && _jsx("span", { children: value })] }, name))) }));
}
