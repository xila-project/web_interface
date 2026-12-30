"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { CSPProvider } from "@base-ui/react/csp-provider";
/**
 * For a page whose content security policy refuses inline styles: Base UI then
 * writes no `<style>` element. It is here because a page with another version of
 * Base UI would give the setting to the wrong copy, without an error.
 */
export function PolicyProvider({ children }) {
    return _jsx(CSPProvider, { disableStyleElements: true, children: children });
}
