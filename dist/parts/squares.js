import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Groups of equal squares in columns, with an empty column between two groups.
 * They fill the width. The text of the page must say the numbers.
 */
export function Squares({ groups, rows, }) {
    const columns = groups.reduce((sum, { count }) => sum + Math.ceil(count / rows) + 1, -1);
    const size = (width, height) => ({ "--width": width, "--height": height });
    return (_jsx("div", { className: "xila-squares", "aria-hidden": "true", children: _jsx("div", { style: { "--columns": columns, "--rows": rows }, children: groups.map(({ name, count, tone }) => (_jsxs("div", { children: [_jsx("span", { "data-tone": tone, style: size(Math.floor(count / rows), rows) }), count % rows > 0 && (_jsx("span", { "data-tone": tone, style: size(1, count % rows) }))] }, name))) }) }));
}
