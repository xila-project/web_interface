# 0001. Use shadcn/ui on Base UI with React

- Status: Accepted
- Date: 2026-12-30
- Source: Measurements on mockups of two pages of the board manager, 2026-12-29
- Review trigger: A new major version of Base UI, the end of one of these projects, or a page that is too slow because of its size

## Context

The board manager and the website have the same look, but each of them has its own styles. The board manager uses Preact and has its own controls. The website uses Astro and has no component library. A common package needs components that work with the keyboard and with a screen reader, and that a strict content security policy permits.

Two libraries were compared: shadcn/ui 4.24.1 on Base UI 1.10.0, and Mantine 9.9.1. Two pages of the board manager were built with each library, with the same content and look, with React 19 and with Preact 11.3.

## Measurements

The sizes are the script and the styles of the two pages, with gzip.

|                                               | shadcn/ui on Base UI                            | Mantine                                        |
| --------------------------------------------- | ----------------------------------------------- | ---------------------------------------------- |
| Size with React                               | 154.5 KB                                        | 149.4 KB                                       |
| Size with Preact                              | 97.4 KB                                         | 91.6 KB, only with a stand-in for one function |
| Preact                                        | All components work the same, except the select | Does not build: Preact has no `Activity`       |
| Violations of the policy of the board manager | 0                                               | 0                                              |
| Packages at run time, with React              | 16                                              | 23                                             |
| Rules of axe with a fault                     | 1: the open list of the select has no landmark  | 4, in the dialog and the open list             |
| Select with the keyboard, with React          | Starts at the selected value                    | Sometimes starts at the top of the list        |
| Library code in this repository               | Yes                                             | No                                             |

React and Preact were compared with 19 tests of the behaviour of shadcn/ui: keys, focus, mouse, scroll and accessible names. 18 tests had the same result. The select was different each time. A user opens the list with a key while Europe/Paris is selected, then presses the down arrow key:

- With React, the next item is Europe/Podgorica.
- With Preact, the focus is on the frame of the list, and the next item is Africa/Abidjan, the first one.

A probable cause is the order of two focus calls in Base UI. One `onFocus` property on the list corrects it. The fault gave no error message: only the comparison showed it. The menu and the combobox of Base UI use the same navigation code. They were not tested.

## Decision

- Use the components of shadcn/ui on Base UI, with React.
- Keep the files of shadcn/ui as its command writes them. All of our look is in one style sheet, which uses their `data-slot` names.
- Add a component only when a page of Xila uses it.
- Main buttons have the colour of the text. The orange signal colour is only for a part that is active or that changes.

## Impact on the design priorities

This code runs in the browser of the user. It uses no RAM and no flash memory of a board.

## Limits

- The board manager becomes larger. Its page had 51 KB. Its conversion to React without a component library had 112.5 KB, and a trial conversion to this package has 193 KB. The size is a goal and not a limit.
- The measurements used Chromium. The tests of this repository also use Firefox and WebKit. A screen reader and a real telephone were not tested.
- The open list of the select is outside the landmarks of the page. The test of the open select does not use the rule `region` of axe.
- The open list has no accessible name. Base UI accepts one on its list, but the file of shadcn/ui passes no property to it. The button that opens the list has the name.
- A wide table scrolls in its container, and the file of shadcn/ui passes no property to it. axe reports a fault if the table has no link and no button, because a user of the keyboard cannot scroll it in each browser.

## Alternatives that were rejected

- **Mantine.** It needs no library code in this repository. But its select is not reliable with the keyboard, it has more faults in the check with axe, and it needs more packages.
- **Preact.** It makes a page 57 KB smaller. But each update of Base UI would need the comparison with React again.
- **Our own components.** They are the smallest solution. But we would maintain the focus, the keyboard and the accessible names of each dialog and each list.
