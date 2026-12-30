import type { ReactNode } from "react";
/**
 * For a page whose content security policy refuses inline styles: Base UI then
 * writes no `<style>` element. It is here because a page with another version of
 * Base UI would give the setting to the wrong copy, without an error.
 */
export declare function PolicyProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
