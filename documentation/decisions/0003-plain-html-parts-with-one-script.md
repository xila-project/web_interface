# 0003. Write the parts of a page as plain HTML with one small script

- Status: Accepted
- Date: 2026-12-30
- Source: The approved design of the website, and an inventory of its parts, 2026-12-30
- Review trigger: A part that needs a state, or a page that needs a drop-down menu

## Context

The website and the board manager need the same header, menu, footer and other parts. The website uses Astro and Starlight, and most of its pages have no React in the browser. The board manager is a React application. Starlight writes tables, callouts and code itself, so it can give them a class name but no component.

## Decision

- `src/styles/parts.css` has the look of these parts. Each class name starts with `xila-`. Names without a prefix met names of Tailwind CSS (`outline`) and of Expressive Code (`title`, `wrap`) in a trial.
- `data-slot` is only for the components of shadcn/ui, which are in `style.css`. A page that uses none of them does not load `style.css`.
- A part with much HTML is a React component without a state. Astro writes it as plain HTML, and a React application uses the same component.
- The browser opens the menu of the header: `<button command="show-modal">` and `<dialog>`. It holds the focus and closes with Escape.
- `src/page.js` is the only script. It runs in the `<head>`: it selects the theme before the browser draws the page, changes it for each theme button, closes the menu after a link, and opens the menu in a browser without `command`.
- The theme button has both names, and the style sheet shows one. So it needs no state and no React in the browser.

## Drop-down menu

There is none. The board manager uses no menu. The website has one group of two links next to a button on each documentation page. The menu of Base UI needs React in the browser, which is 113 KB with gzip on each of these pages. `<details>` opens two links without a script.

## Impact on the design priorities

This code runs in the browser of the user. It uses no RAM and no flash memory of a board.

## Consequences

- `parts.css` with the shared values has 4.2 KB with gzip when it is minified, and 5.8 KB as it is in the package. `page.js` is not minified and has 1.0 KB.
- A page must load `page.js`. Without it, the theme button does nothing, and the menu opens only in a browser that knows `command`.
- A page has one header, because the menu has a fixed identifier.
- The header changes to the menu at one width, 56 times the size of the text, which fits three links, the search and three buttons. A page with more links must check this width.

## Alternatives that were rejected

- **A second version of each part for Astro.** Two versions of the same HTML would become different.
- **The dialog of shadcn/ui for the menu.** Each page of the website would need React in the browser.
- **The names of Starlight in this package.** Only the website uses Starlight. It connects the parts to the HTML of Starlight itself.
