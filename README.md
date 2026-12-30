# Xila web interface

The common look of the web pages of [Xila](https://www.xila.dev): colours, fonts and components. The components are the ones of [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com), for React 19. The simple ones also work as plain HTML without a script.

## Contents

| Import                                | Content                                                                                                                                        |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `xila-web-interface/style.css`        | The shared values and the look of all components                                                                                               |
| `xila-web-interface/values.css`       | The shared values only                                                                                                                         |
| `xila-web-interface/fonts.css`        | Montserrat and Geist Mono, with their files. Latin characters only                                                                             |
| `xila-web-interface/theme.js`         | A script for the `<head>` that selects the theme of the last visit                                                                             |
| `xila-web-interface/ui/<name>`        | `button`, `checkbox`, `collapsible`, `dialog`, `field`, `input`, `label`, `progress`, `radio-group`, `select`, `separator`, `table` and `tabs` |
| `xila-web-interface/parts/<name>`     | `logo`, `policy_provider`, `proportional_bar` (with its legend) and `theme_button`                                                             |
| `data-slot="navigation"` on a `<nav>` | Links to the views of a page. The square of the logo marks the link with `aria-current`                                                        |

`page/main.tsx` uses each of them. Run `mise run development` to see it.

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

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--xila-font);
}
```

`style.css` has the class names of Tailwind CSS that the components use, such as `flex` and `sr-only`. A page must not use one of these names for something else.

The names of shadcn/ui that only repeat another value, such as `--accent` and `--primary`, are not on the page. Use `--muted` and `--foreground`. A page or a theme of Starlight can give its own value to `--accent`.

### Content security policy

The components need no `unsafe-inline`. Vite must keep small files as files (`build.assetsInlineLimit: 0`), and Base UI must not write a `<style>` element:

```tsx
import { PolicyProvider } from "xila-web-interface/parts/policy_provider";

<PolicyProvider>{page}</PolicyProvider>;
```

### Theme

A page follows the system. `data-theme="light"` or `data-theme="dark"` on `<html>` selects a theme. `ThemeButton` sets it and keeps the selection under `theme` in the local storage. `xila-web-interface/theme.js` reads it. It must run in the `<head>`, before the browser draws the page. With Vite, put a copy or a link in `public/` and load it without `type="module"`, as [`page/index.html`](page/index.html) does. An import with `?url` is too late: a module runs after the page is on the screen.

```html
<script src="/theme.js"></script>
```

Astro can write it into the page:

```astro
---
import selectedTheme from "xila-web-interface/theme.js?raw";
---

<script is:inline set:html={selectedTheme} />
```

## Astro

A component without a `client:` directive becomes HTML at the build, and the page gets no script. This needs [`@astrojs/react`](https://docs.astro.build/en/guides/integrations-guide/react/). Use it for `button`, `input`, `label`, `table`, `logo` and `proportional_bar`:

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

[`tests/projects/astro`](tests/projects/astro) has both. In plain HTML, the proportional bar has `style` attributes. A page with a policy then needs `style-src-attr 'unsafe-inline'`. Astro also writes inline scripts and one inline style for its islands, so a page with an island needs their hashes in its policy. This is not tested here.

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

`npx playwright install chromium --only-shell` downloads the version of Chromium that the tests pin. The variable `XILA_CHROMIUM_PATH` selects an installed Chromium instead.

The [decision records](documentation/decisions/README.md) explain the design.

## License

[Apache License 2.0](LICENSE). [NOTICE](NOTICE) names the designer of the logo and the parts with another license.
