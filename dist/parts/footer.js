import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Logo } from "./logo.js";
/** The directory of a site. `children` is the last line: links and short texts. */
export function SiteFooter({ directory, children, }) {
    return (_jsxs("footer", { className: "xila-footer", children: [directory && (_jsxs("div", { className: "xila-footer-directory", children: [_jsxs("div", { children: [_jsx("a", { className: "xila-home", href: directory.home.href, "aria-label": directory.home.label, children: _jsx(Logo, {}) }), _jsx("p", { children: directory.sentence })] }), _jsx("nav", { "aria-label": directory.label, children: directory.lists.map(({ name, links }) => (_jsxs("div", { children: [_jsx("h2", { children: name }), _jsx("ul", { role: "list", children: links.map(({ label, href }) => (_jsx("li", { children: _jsx("a", { href: href, children: label }) }, href))) })] }, name))) })] })), _jsx("div", { className: "xila-footer-line", children: children })] }));
}
