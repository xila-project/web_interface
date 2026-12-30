# Xila web interface

The common look of the web pages of [Xila](https://www.xila.dev): colours, fonts and components. The components are the ones of [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com), for React 19. The simple ones also work as plain HTML without a script.

## Contents

| Import                            | Content                                                                                                                                        |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `xila-web-interface/values.css`   | The shared values only                                                                                                                         |
| `xila-web-interface/style.css`    | The shared values and the look of the components of shadcn/ui                                                                                  |
| `xila-web-interface/parts.css`    | The look of our own parts, which work as plain HTML. It needs the shared values                                                                |
| `xila-web-interface/fonts.css`    | Montserrat and Geist Mono, with their files. Latin characters only                                                                             |
| `xila-web-interface/page.js`      | The script of a page, for its `<head>`: the theme and the menu of the header                                                                   |
| `xila-web-interface/ui/<name>`    | `button`, `checkbox`, `collapsible`, `dialog`, `field`, `input`, `label`, `progress`, `radio-group`, `select`, `separator`, `table` and `tabs` |
| `xila-web-interface/parts/<name>` | `footer`, `header` (with its menu), `logo`, `policy_provider`, `proportional_bar` (with its legend), `squares` and `theme_button`              |

These parts are only class names of `parts.css`:

| Class name                                                 | Element                                                                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `xila-action`                                              | A large button or link. `data-variant="second"` for the second one, `data-size="small"` for a small one |
| `xila-go`                                                  | A link that stands alone, with an arrow                                                                 |
| `xila-navigation`                                          | A `<nav>` with links. The square of the logo marks the one with `aria-current`                          |
| `xila-breadcrumb`                                          | A `<nav>` with an `<ol>`: the path to a page                                                            |
| `xila-rows`                                                | A `<ul>` of links. Each link has a `<strong>` name and a `<span>` text                                  |
| `xila-callout`                                             | An `<aside>` with `data-kind`: `note`, `tip`, `caution` or `danger`. Its title has `xila-callout-title` |
| `xila-code`                                                | A `<figure>` with a `<figcaption>` and a `<pre>`. `data-device` for what a device prints                |
| `xila-table`                                               | A `<table>`. On a phone, a row is a list, and `data-label` of a cell names its column                   |
| `xila-details`, `xila-steps`                               | A `<details>`, and an `<ol>`                                                                            |
| `xila-screen`                                              | A black frame around the picture of a screen                                                            |
| `xila-square`                                              | The square that marks an active part. `data-off` for one that is not active                             |
| `xila-icon-button`, `xila-search-button`, `xila-menu-item` | Buttons and links in the header and its menu                                                            |

`page/main.tsx` and `page/plain_parts.tsx` use each of them. Run `mise run development` to see it.

## Installation

The package is not on npm. Install one commit of `main` from GitHub. A commit of another branch can disappear after its pull request.

```sh
npm install --allow-git=root "github:xila-project/web_interface#<commit>" react react-dom
npm install --save-dev @types/react @types/react-dom
```

npm 12 refuses a package from Git without `allow-git`. Put `allow-git=root` in the `.npmrc` of the project, because `npm ci` needs it too. Only a project with TypeScript needs the second command.

`dist/` is in Git, so the installation runs no script and works with `--ignore-scripts`. A project does not need Tailwind CSS.

Import the styles before the ones of the page. The package gives no style to the page itself:

```css
@import "xila-web-interface/fonts.css";
@import "xila-web-interface/style.css";
@import "xila-web-interface/parts.css";

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--xila-font);
}
```

A page without a component of shadcn/ui needs `values.css` in place of `style.css`.

`style.css` has the class names of Tailwind CSS that the components use, such as `flex` and `sr-only`. A page must not use one of these names for something else.

The names of shadcn/ui that only repeat another value, such as `--accent` and `--primary`, are not on the page. Use `--muted` and `--foreground`. A page or a theme of Starlight can give its own value to `--accent`.

### Content security policy

The components need no `unsafe-inline`. Vite must keep small files as files (`build.assetsInlineLimit: 0`), and Base UI must not write a `<style>` element:

```tsx
import { PolicyProvider } from "xila-web-interface/parts/policy_provider";

<PolicyProvider>{page}</PolicyProvider>;
```

### Script of a page

`xila-web-interface/page.js` must run in the `<head>`, before the browser draws the page. With Vite, put a copy or a link in `public/` and load it without `type="module"`, as [`page/index.html`](page/index.html) does. An import with `?url` is too late: a module runs after the page is on the screen.

```html
<script src="/page.js"></script>
```

In Astro, `is:inline` keeps the script as it is. `public/` has the copy here too:

```astro
<script is:inline src="/page.js"></script>
```

A page follows the system. `data-theme="light"` or `data-theme="dark"` on `<html>` selects a theme. The script sets it when the user presses a `ThemeButton`, and keeps the selection under `theme` in the local storage.

## Header, menu and footer

`SiteHeader` and `SiteFooter` have no state, so an Astro page and a React application use the same ones. Put the header in a `<header>`, which gives the position. When the header is narrow, its links are in a menu that fills the screen.

A header that stays at the top of the screen hides the target of a link to a part of the page. Give the page `scroll-padding-top: var(--xila-header-height)`.

```tsx
<header>
  <SiteHeader
    home={{ href: "/", label: "Xila home" }}
    links={[{ label: "Packages", href: "/packages/", current: "page" }]}
    labels={{ navigation: "Site", menu: "Menu", close: "Close the menu" }}
    tools={<ThemeButton labels={themes} />}
    menu={<ThemeButton labels={themes} showLabel />}
  >
    {search}
  </SiteHeader>
</header>
```

`children` are always in the header. A narrow header does not show `tools`, so `menu` must have them too. In Astro, `tools` and `menu` are slots: `<ThemeButton slot="tools" labels={themes} />`.

## Astro

A component without a `client:` directive becomes HTML at the build, and the page gets no script. This needs [`@astrojs/react`](https://docs.astro.build/en/guides/integrations-guide/react/). Use it for `button`, `input`, `label`, `table` and each of our own parts:

```astro
---
import { Input } from "xila-web-interface/ui/input";
import { Label } from "xila-web-interface/ui/label";
import { buttonVariants } from "xila-web-interface/ui/button";
---

<Label htmlFor="search">Search</Label>
<Input id="search" type="search" />
<a class={buttonVariants({ variant: "outline" })} href="/packages/">Packages</a>
```

A component that reacts to the user is an island. Put its parts in one React component, and load it with `client:load`:

```astro
<TimeZone client:load />
```

[`tests/projects/astro`](tests/projects/astro) has both. In plain HTML, the proportional bar and the squares have `style` attributes. A page with a policy then needs `style-src-attr 'unsafe-inline'`. Astro also writes inline scripts and one inline style for its islands, so a page with an island needs their hashes in its policy. This is not tested here.

Starlight gives its own look to lists, `<details>` and other elements of its content. Put the parts of this package in an element with `class="not-content"` there.

A table that comes from Markdown has no `data-label`, so it stays a table on a phone. To get a list, add the attribute to each cell.

## Update shadcn/ui

The files in `src/ui/` are the ones of the shadcn command, without a change. The behaviour comes from `@base-ui/react`, which npm updates.

1. Replace the files: `mise run components:update`.
2. Read the difference: `git diff src/ui`. Look for a changed `data-slot` name or class name that `src/styles/style.css` uses.
3. Make the package: `mise run package`.
4. Build and test: `mise run build && mise run ci:browser-tests`.
5. Compare the component page with its earlier look.
6. Commit `src/ui/` and `dist/` together.

To add a component, run `mise exec -- npx shadcn add <name>`, and continue at step 2.

`shadcn add` can write a new dependency into `package.json`. Read `git diff package.json`: the version must be exact and at least seven days old. `npm view <package> time` shows the dates.

## Development

[mise](https://mise.jdx.dev) installs the pinned tools. `mise tasks` shows each command. Start with `mise run dependencies:install`, then `mise run development`.

`npx playwright install --only-shell chromium firefox webkit` downloads the versions of the browsers that the tests pin. The variable `XILA_CHROMIUM_PATH` selects an installed Chromium instead.

The [decision records](documentation/decisions/README.md) explain the design.

## License

[Apache License 2.0](LICENSE). [NOTICE](NOTICE) names the designer of the logo and the parts with another license.
