import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** A bar in which each part has its real share of the width. */
export function ProportionalBar({ parts }) {
    return (_jsx("div", { "data-slot": "proportional-bar", "aria-hidden": "true", children: parts.map(({ name, share, tone }) => (_jsx("span", { "data-tone": tone, style: { flexGrow: share } }, name))) }));
}
/** One entry can name several parts of the bar, if they have the same tone. */
export function ProportionalBarLegend({ entries, }) {
    return (_jsx("ul", { "data-slot": "proportional-bar-legend", children: entries.map(({ name, value, tone }) => (_jsxs("li", { "data-slot": "proportional-bar-legend-entry", children: [_jsx("span", { "data-tone": tone, "aria-hidden": "true" }), name, " ", value !== undefined && (_jsx("span", { "data-slot": "proportional-bar-legend-value", children: value }))] }, name))) }));
}
