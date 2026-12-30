# 0002. Keep the built package in Git

- Status: Accepted
- Date: 2026-12-30
- Source: Installation tests with npm 11.19.1, Vite 8.4.5 and Astro 7.5.3
- Review trigger: A publication on npm, or a project that uses Tailwind CSS for its own pages

## Context

Other repositories install this package from GitHub at one commit. They use `ignore-scripts=true`, so no package runs code during an installation. The sources are TypeScript files and a style sheet for Tailwind CSS. A browser reads neither of them.

Three forms of the package were installed with `npm install git+file://<repository>#<commit>` into a Vite and an Astro project, with and without `--ignore-scripts`. The projects check their types and build a page.

| Form                                          | Result                                                                                                 | Packages in the Vite project |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------- |
| `dist/` in Git                                | Works in the four installations                                                                        | 84                           |
| `prepare` script that makes `dist/`           | With `--ignore-scripts`, npm reports a success, but `dist/` is missing and the build of the page fails | -                            |
| Source files                                  | The build fails: the project cannot read the imports of Tailwind CSS                                   | -                            |
| Source files, and Tailwind CSS in the project | Works in the four installations. Each project needs the Tailwind CSS plugin                            | 333                          |

npm also installs the development dependencies of a Git package when its `package.json` has a script with the name `build`, `prepare`, `prepack`, `preinstall`, `install` or `postinstall`, also with `--ignore-scripts`. Only the name `build` in place of `make` increased the time of an installation from 3 to 9 seconds.

## Decision

- `dist/` is in Git. It has one JavaScript file and one type file for each component, and one style sheet.
- `mise run package` makes it. A check in continuous integration makes it again and refuses a difference.
- `package.json` has no script with a name of the list above.
- `mise run ci:installation` repeats the test for the first form.

## Impact on the design priorities

This code runs in the browser of the user. It uses no RAM and no flash memory of a board.

## Limits

- A change in `src/` appears two times in a pull request.
- The style sheet has the styles of all components, also of the ones that a page does not use. It has 10 KB with gzip.
- The style sheet has the class names of Tailwind CSS that the components use. A page cannot use one of these names for something else.

## Alternatives that were rejected

- **A build during the installation.** It fails without an error message in a project that runs no scripts.
- **Source files.** Each project would need Tailwind CSS, its plugin and the same configuration.
- **A publication on npm.** It needs an account, a release for each change and a token. Two projects of the same organization do not need it.
