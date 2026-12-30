# Xila web interface agent guide

This repository holds the common look and the components of the web pages of Xila. The rules for every Xila repository are in [`AGENTS.md` of the workspace](https://github.com/xila-project/workspace/blob/main/AGENTS.md). This file adds the rules of this repository.

Read `documentation/decisions/` before you change a design that a record covers. Add or supersede a record when you make a design choice.

## Structure

| Path                       | Content                                                                    |
| -------------------------- | -------------------------------------------------------------------------- |
| `src/ui/`                  | The components of shadcn/ui, as its command writes them                    |
| `src/parts/`               | Our own components                                                         |
| `src/styles/values.css`    | The shared values: colours, fonts, sizes and motion                        |
| `src/styles/style.css`     | Our look on the components of shadcn/ui                                    |
| `src/styles/parts.css`     | Our own parts, which work as plain HTML                                    |
| `src/styles/fonts.css`     | The font faces. Their files are in `src/fonts/`                            |
| `src/page.js`              | The script of a page: the theme and the menu of the header                 |
| `dist/`                    | The package that `mise run package` makes from `src/`. It is in Git        |
| `page/`                    | The component page, for the tests and the development. It is not published |
| `tests/projects/`          | A Vite and an Astro project that use the package                           |
| `tests/browser/`           | Tests of the component page and of the Astro project, with Playwright      |
| `tests/installation/`      | Installs the last commit into the two projects                             |
| `documentation/decisions/` | Decision records                                                           |

## Rules

- **Contents.** Add a component only when a page of Xila uses it. Put it on the component page and in the tests in the same pull request.
- **Files of shadcn/ui.** Do not edit a file in `src/ui/`. Put each change of the look in `src/styles/style.css`, with the `data-slot` names. Use `mise run components:update` to add or replace a file.
- **Our own parts.** Put their look in `src/styles/parts.css`, with class names that start with `xila-`. A part has no state and must work as plain HTML in Astro (decision record 0003).
- **Colours.** Use the values of `src/styles/values.css`. The signal colour is only for a part that is active or that changes. A main button has the colour of the text.
- **Package.** Run `mise run package` after a change in `src/`, and commit `dist/` with it.
- **Names of scripts.** Do not give a script in `package.json` one of these names: `build`, `prepare`, `prepack`, `preinstall`, `install`, `postinstall`. With one of them, npm installs the development dependencies in each project that uses the package (decision record 0002).
- **Files.** No script, font or image from another site. The component page has the policy of the board manager, and a violation fails a test.
- **Dependencies.** Each version is exact and at least seven days old. No package runs an installation script (`.npmrc`). A new dependency at run time needs a decision record.
- **Texts.** A component has no text of its own. The page gives each label.
- **Checks of the look.** Check each change at 390, 768, 1024 and 1440 pixels, in both themes, with the keyboard and with reduced motion. `checkView` in `tests/browser/helpers.ts` does the measurable part.

## Checks

Run these commands before you open a pull request. The last one tests the last commit, and not the changes after it.

```sh
mise run ci:format && mise run ci:types && mise run ci:package
mise run build && mise run ci:browser-tests
mise run ci:installation
```
