import { MenuIcon, XIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "./logo.tsx";

export interface SiteLink {
  readonly label: string;
  readonly href: string;
  /** `page` for the page itself, and `true` for a page below it. */
  readonly current?: "page" | "true" | undefined;
}

const MENU = "xila-menu";

/**
 * The header of a page, and the menu that fills the screen when the header is
 * narrow. Put it in a `<header>`, which gives the position. It has no state:
 * the browser opens the menu, and `page.js` helps the older ones.
 */
export function SiteHeader({
  home,
  links,
  labels,
  tools,
  menu,
  children,
}: {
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
}) {
  const navigation = links.map(({ label, href, current }) => (
    <a key={href} href={href} aria-current={current}>
      {label}
    </a>
  ));
  const hasMenu = links.length > 0 || Boolean(menu);
  return (
    <div className="xila-header" data-menu={hasMenu || undefined}>
      <div className="xila-header-bar">
        <a className="xila-home" href={home.href} aria-label={home.label}>
          <Logo />
          {home.name && <span>{home.name}</span>}
        </a>
        {links.length > 0 && (
          <nav className="xila-navigation" aria-label={labels.navigation}>
            {navigation}
          </nav>
        )}
        <div className="xila-header-tools">
          {children}
          {tools && <div className="xila-header-wide">{tools}</div>}
          {hasMenu && (
            <button
              type="button"
              className="xila-icon-button xila-menu-button"
              aria-label={labels.menu}
              // React has no types for these two.
              {...{ command: "show-modal", commandfor: MENU }}
            >
              <MenuIcon aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      {hasMenu && (
        <dialog id={MENU} className="xila-menu" aria-label={labels.menu}>
          <form method="dialog">
            <Logo />
            <button className="xila-icon-button" aria-label={labels.close}>
              <XIcon aria-hidden="true" />
            </button>
          </form>
          {links.length > 0 && (
            <nav aria-label={labels.navigation}>{navigation}</nav>
          )}
          {menu && <div className="xila-menu-more">{menu}</div>}
        </dialog>
      )}
    </div>
  );
}
