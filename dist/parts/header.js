import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MenuIcon, XIcon } from "lucide-react";
import { Logo } from "./logo.js";
const MENU = "xila-menu";
/**
 * The header of a page, and the menu that fills the screen when the header is
 * narrow. Put it in a `<header>`, which gives the position. It has no state:
 * the browser opens the menu, and `page.js` helps the older ones.
 */
export function SiteHeader({ home, links, labels, tools, menu, children, }) {
    const navigation = links.map(({ label, href, current }) => (_jsx("a", { href: href, "aria-current": current, children: label }, href)));
    const hasMenu = links.length > 0 || Boolean(menu);
    return (_jsxs("div", { className: "xila-header", "data-menu": hasMenu || undefined, children: [_jsxs("div", { className: "xila-header-bar", children: [_jsxs("a", { className: "xila-home", href: home.href, "aria-label": home.label, children: [_jsx(Logo, {}), home.name && _jsx("span", { children: home.name })] }), links.length > 0 && (_jsx("nav", { className: "xila-navigation", "aria-label": labels.navigation, children: navigation })), _jsxs("div", { className: "xila-header-tools", children: [children, tools && _jsx("div", { className: "xila-header-wide", children: tools }), hasMenu && (_jsx("button", { type: "button", className: "xila-icon-button xila-menu-button", "aria-label": labels.menu, command: "show-modal", commandfor: MENU, children: _jsx(MenuIcon, { "aria-hidden": "true" }) }))] })] }), hasMenu && (_jsxs("dialog", { id: MENU, className: "xila-menu", "aria-label": labels.menu, children: [_jsxs("form", { method: "dialog", children: [_jsx(Logo, {}), _jsx("button", { className: "xila-icon-button", "aria-label": labels.close, children: _jsx(XIcon, { "aria-hidden": "true" }) })] }), links.length > 0 && (_jsx("nav", { "aria-label": labels.navigation, children: navigation })), menu && _jsx("div", { className: "xila-menu-more", children: menu })] }))] }));
}
