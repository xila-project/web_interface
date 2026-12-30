import type { ReactNode } from "react";
export interface SiteLink {
    readonly label: string;
    readonly href: string;
    /** `page` for the page itself, and `true` for a page below it. */
    readonly current?: "page" | "true" | undefined;
}
/**
 * The header of a page, and the menu that fills the screen when the header is
 * narrow. Put it in a `<header>`, which gives the position. It has no state:
 * the browser opens the menu, and `page.js` helps the older ones.
 */
export declare function SiteHeader({ home, links, labels, tools, menu, children, }: {
    /** The link of the logo. `name` is a text after the logo. */
    home: {
        readonly href: string;
        readonly label: string;
        readonly name?: string;
    };
    links: readonly SiteLink[];
    labels: Readonly<Record<"navigation" | "menu" | "close", string>>;
    /** What is in the header at each width, for example the search. */
    children?: ReactNode;
    /** What a narrow header does not show. `menu` must have it too. */
    tools?: ReactNode;
    /** What is in the menu below the links. */
    menu?: ReactNode;
}): import("react").JSX.Element;
