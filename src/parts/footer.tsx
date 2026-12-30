import type { ReactNode } from "react";

import { Logo } from "./logo.tsx";

export interface LinkList {
  readonly name: string;
  readonly links: readonly { readonly label: string; readonly href: string }[];
}

/** The directory of a site. `children` is the last line: links and short texts. */
export function SiteFooter({
  directory,
  children,
}: {
  /** Without it, the footer is only the last line. */
  directory?: {
    readonly home: { readonly href: string; readonly label: string };
    /** One sentence below the logo. */
    readonly sentence: string;
    readonly label: string;
    readonly lists: readonly LinkList[];
  };
  children: ReactNode;
}) {
  return (
    <footer className="xila-footer">
      {directory && (
        <div className="xila-footer-directory">
          <div>
            <a
              className="xila-home"
              href={directory.home.href}
              aria-label={directory.home.label}
            >
              <Logo />
            </a>
            <p>{directory.sentence}</p>
          </div>
          <nav aria-label={directory.label}>
            {directory.lists.map(({ name, links }) => (
              <div key={name}>
                <h2>{name}</h2>
                <ul role="list">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      )}
      <div className="xila-footer-line">{children}</div>
    </footer>
  );
}
