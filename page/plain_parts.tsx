/** The parts of `parts.css`. They need no React, except to write their HTML. */
import {
  InfoIcon,
  OctagonAlertIcon,
  SearchIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { SiteFooter } from "xila-web-interface/parts/footer";
import { SiteHeader } from "xila-web-interface/parts/header";
import { Squares } from "xila-web-interface/parts/squares";
import { ThemeButton } from "xila-web-interface/parts/theme_button";

import { Section } from "./section.tsx";

const THEMES = { light: "Use the light theme", dark: "Use the dark theme" };
const CALLOUTS = [
  {
    kind: "note",
    title: "Note",
    text: "The board keeps the date only while it has power.",
    Icon: InfoIcon,
  },
  {
    kind: "caution",
    title: "Caution",
    text: "The first start deletes the files of an older build.",
    Icon: TriangleAlertIcon,
  },
  {
    kind: "danger",
    title: "No way back",
    text: "This command erases the complete flash memory.",
    Icon: OctagonAlertIcon,
  },
];
const DEVICES = [
  [
    "/devices/gpio/d10",
    <>
      Pin <code>P1.02</code> of the board
    </>,
    "High impedance after the start",
  ],
  ["/devices/gpio/led_red", "Onboard LED", ""],
];

export function Header() {
  return (
    <header>
      <SiteHeader
        home={{ href: "#home", label: "Xila, components", name: "Components" }}
        links={[
          { label: "Documentation", href: "#documentation", current: "true" },
          { label: "Packages", href: "#packages" },
          { label: "Try Xila", href: "#try" },
        ]}
        labels={{ navigation: "Site", menu: "Menu", close: "Close the menu" }}
        tools={<ThemeButton labels={THEMES} />}
        menu={
          <>
            <a className="xila-menu-item" href="#reference">
              Reference
            </a>
            <ThemeButton labels={THEMES} showLabel />
          </>
        }
      >
        <button
          type="button"
          className="xila-search-button"
          aria-keyshortcuts="Control+K"
        >
          <SearchIcon aria-hidden="true" />
          <span>Search</span>
          <kbd aria-hidden="true">Ctrl K</kbd>
        </button>
      </SiteHeader>
    </header>
  );
}

export function Footer() {
  return (
    <SiteFooter
      directory={{
        home: { href: "#home", label: "Xila home" },
        sentence: "An operating system for microcontrollers",
        label: "Site directory",
        lists: ["Run Xila", "Develop", "Contribute", "Project"].map((name) => ({
          name,
          links: ["First page", "Second page"].map((label) => ({
            label,
            href: `#${name}-${label}`.replaceAll(" ", "-"),
          })),
        })),
      }}
    >
      <span>
        Logo by <a href="#designer">its designer</a>
      </span>
      <a href="#license">Apache 2.0 License</a>
    </SiteFooter>
  );
}

export function PlainParts() {
  return (
    <>
      <Section title="Actions">
        <div className="row">
          <a className="xila-action" href="#start">
            <span className="xila-square" aria-hidden="true" />
            Start Xila in the browser
          </a>
          <a className="xila-action" data-variant="second" href="#flash">
            Flash a board
          </a>
          <button type="button" className="xila-action" data-size="small">
            Copy
          </button>
          <a className="xila-go" href="#steps">
            Read the steps
          </a>
        </div>
      </Section>
      <Section title="Links">
        <nav className="xila-breadcrumb" aria-label="Breadcrumb">
          <ol role="list">
            <li>
              <a href="#documentation">Documentation</a>
            </li>
            <li>
              <a href="#guides">How-to guides</a>
            </li>
            <li>Run Xila</li>
          </ol>
        </nav>
        <nav className="xila-navigation" aria-label="Views">
          <a href="#overview" aria-current="page">
            Overview
          </a>
          <a href="#files">Files</a>
        </nav>
        <ul className="xila-rows wide" role="list">
          <li>
            <a href="#install">
              <strong>Install Xila on a board</strong>{" "}
              <span>Write the firmware from the browser.</span>
            </a>
          </li>
          <li>
            <a href="#docker">
              <strong>Run Xila with Docker</strong>
            </a>
          </li>
        </ul>
      </Section>
      <Section title="Callouts">
        {CALLOUTS.map(({ kind, title, text, Icon }) => (
          <aside
            key={kind}
            className="xila-callout"
            data-kind={kind}
            aria-label={title}
          >
            <p className="xila-callout-title" aria-hidden="true">
              <Icon /> {title}
            </p>
            <p>{text}</p>
          </aside>
        ))}
      </Section>
      <Section title="Code">
        <figure className="xila-code wide">
          <figcaption>Host shell, in the Platforms checkout</figcaption>
          <pre>
            <code>mise run build:nano-33-ble -- --features gpio</code>
          </pre>
        </figure>
        <figure className="xila-code wide" data-device>
          <figcaption>Xila shell</figcaption>
          <pre>
            <samp>
              Error: Wasm(<mark>MemoryOutOfBounds</mark>)
            </samp>
          </pre>
        </figure>
      </Section>
      <Section title="Table, details and steps">
        <table className="xila-table" aria-label="Devices">
          <thead>
            <tr>
              <th>Device</th>
              <th>Board resource</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {DEVICES.map(([device, resource, note], index) => (
              <tr key={index}>
                <td>{device}</td>
                <td data-label="Board resource">{resource}</td>
                <td data-label="Notes">{note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="wide">
          {["What the installer verifies", "What stays"].map((name) => (
            <details key={name} className="xila-details">
              <summary>{name}</summary>
              <p>The files of the user and the firmware.</p>
            </details>
          ))}
        </div>
        <ol className="xila-steps">
          <li>Connect the board.</li>
          <li>Select the serial port.</li>
        </ol>
      </Section>
      <Section title="Screen and squares">
        <div className="xila-screen">
          <img src="/favicon.svg" alt="The logo of Xila" />
        </div>
        <div className="wide">
          <Squares
            rows={6}
            groups={[
              { name: "firmware", count: 200, tone: "quiet" },
              { name: "package", count: 15, tone: "signal" },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
