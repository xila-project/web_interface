import type { ReactNode } from "react";
export interface LinkList {
    readonly name: string;
    readonly links: readonly {
        readonly label: string;
        readonly href: string;
    }[];
}
/** The directory of a site. `children` is the last line: links and short texts. */
export declare function SiteFooter({ directory, children, }: {
    /** Without it, the footer is only the last line. */
    directory?: {
        readonly home: {
            readonly href: string;
            readonly label: string;
        };
        /** One sentence below the logo. */
        readonly sentence: string;
        readonly label: string;
        readonly lists: readonly LinkList[];
    };
    children: ReactNode;
}): import("react").JSX.Element;
