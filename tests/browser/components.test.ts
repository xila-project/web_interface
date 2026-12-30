import { expect, test, type Page } from "@playwright/test";

import {
  checkView,
  collectErrors,
  collectForeignRequests,
  styleOf,
} from "./helpers.ts";

const openDialog = async (page: Page) => {
  await page.getByRole("button", { name: "Install Weather" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
};
const openSelect = async (page: Page) => {
  await page.getByRole("combobox", { name: "Time zone" }).click();
  await expect(page.getByRole("listbox")).toBeVisible();
};
const openLog = (page: Page) =>
  page.getByRole("button", { name: "Log", exact: true }).click();

let errors: string[];
let foreignRequests: string[];

test.beforeEach(async ({ page, baseURL }) => {
  errors = collectErrors(page);
  foreignRequests = collectForeignRequests(page, baseURL);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

// The policy of the page is the one of the board manager. A violation is an
// error in the console.
test.afterEach(() => {
  expect(errors).toEqual([]);
  expect(foreignRequests).toEqual([]);
});

test.describe("each width and theme", () => {
  test("components", async ({ page }) => {
    await checkView(page);
  });

  test("open log", async ({ page }) => {
    await openLog(page);
    await checkView(page);
  });

  test("open dialog", async ({ page }) => {
    await openDialog(page);
    await checkView(page);
  });

  test("open select", async ({ page }) => {
    await openSelect(page);
    // Base UI puts the open list at the end of the body, outside the landmarks.
    await checkView(page, { exception: "region" });
  });
});

test("the fonts and the colours are the ones of the shared values", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  const button = page.getByRole("button", { name: "Update" }).first();
  const signal = page.locator('[data-slot="progress-indicator"]');
  expect(await styleOf(button, "background-color")).toBe("rgb(19, 20, 21)");
  expect(await styleOf(signal, "background-color")).toBe("rgb(230, 75, 32)");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect
    .poll(() => styleOf(button, "background-color"))
    .toBe("rgb(247, 247, 245)");
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter(({ status }) => status === "loaded")
      .map(({ family }) => family.replaceAll('"', ""));
  });
  expect(fonts.sort()).toEqual(["Geist Mono", "Montserrat"]);
});

test("a button that erases is strong, and weak when it is not available", async ({
  page,
}) => {
  const button = page.getByRole("button", { name: "Erase and install" });
  for (const [colorScheme, danger, text, muted] of [
    ["light", "rgb(179, 38, 30)", "rgb(255, 255, 255)", "rgb(245, 244, 240)"],
    ["dark", "rgb(255, 138, 128)", "rgb(16, 17, 18)", "rgb(28, 30, 32)"],
  ] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const [enabled, disabled] = [button.first(), button.last()];
    await expect(enabled).toHaveCSS("background-color", danger);
    await expect(enabled).toHaveCSS("color", text);
    await expect(disabled).toHaveCSS("background-color", muted);
    await enabled.hover();
    await expect(enabled).not.toHaveCSS("background-color", danger);
    await checkView(page, { widths: [1024] });
    await page.mouse.move(0, 0);
  }
});

for (const variant of [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
])
  test(`a button that works does not react to the pointer: ${variant}`, async ({
    page,
  }) => {
    const button = page.getByRole("button", { name: variant, exact: true });
    const unavailable = page.getByRole("button", { name: "Not available" });
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await button.hover();
      for (const property of ["background-color", "border-color", "color"])
        await expect(button).toHaveCSS(
          property,
          await styleOf(unavailable, property),
        );
      await page.mouse.move(0, 0);
    }
  });

test("a large button has the size of the main action", async ({ page }) => {
  const button = page.getByRole("button", { name: "Update the firmware" });
  const action = page.locator(".xila-action:not([data-size])").first();
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const at of [button, action]) {
      expect((await at.boundingBox())?.height).toBe(48);
      expect(await styleOf(at, "font-size")).toBe("15px");
      expect(await styleOf(at, "padding-left")).toBe("22px");
    }
  }
  // Large text on a phone: the name has two lines.
  await page.setViewportSize({ width: 320, height: 900 });
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  const { x = 0, width = 0 } = (await button.boundingBox()) ?? {};
  expect(x + width).toBeLessThanOrEqual(320);
});

test("the theme button selects a theme and keeps it", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  const outline = page.getByRole("button", { name: "Remove" }).first();
  await page.getByRole("button", { name: "Use the dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect.poll(() => styleOf(outline, "color")).toBe("rgb(247, 247, 245)");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Use the light theme" }),
  ).toBeVisible();
  await page.evaluate(() => localStorage.clear());
});

test("the theme button follows the system", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await expect(
    page.getByRole("button", { name: "Use the dark theme" }),
  ).toBeVisible();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(
    page.getByRole("button", { name: "Use the light theme" }),
  ).toBeVisible();
});

test.describe("keyboard", () => {
  test("each control shows the focus", async ({ page }) => {
    const controls = page.locator(
      "header a, header button, main :is(a, button, input):visible:not([aria-hidden])",
    );
    const names = new Set<string>();
    for (let count = await controls.count(); count > 0; count--) {
      await page.keyboard.press("Tab");
      const focused = page.locator(":focus");
      if ((await focused.count()) === 0) break;
      names.add(await focused.evaluate((at) => at.outerHTML.slice(0, 400)));
      // The browser draws the ring of a link that is not a component.
      expect(await styleOf(focused, "outline-style")).not.toBe("none");
    }
    // The three choices of the radio group and the three tabs are one stop each.
    expect(names.size).toBeGreaterThan(18);
  });

  test("select: the arrow keys start at the selected value", async ({
    page,
  }) => {
    const zone = page.getByRole("combobox", { name: "Time zone" });
    const value = zone.locator('[data-slot="select-value"]');
    for (const key of ["ArrowDown", "Enter", "Space"]) {
      await zone.focus();
      await page.keyboard.press(key);
      await expect(
        page.getByRole("option", { name: "Europe/Paris" }),
      ).toBeFocused();
      await page.keyboard.press("ArrowDown");
      await expect(
        page.getByRole("option", { name: "Europe/Podgorica" }),
      ).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("listbox")).toBeHidden();
      await expect(zone).toBeFocused();
      await expect(value).toHaveText("Europe/Paris");
    }
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("option", { name: "Europe/Paris" }),
    ).toBeFocused();
    await page.keyboard.type("Pac");
    await expect(
      page.getByRole("option", { name: "Pacific/Auckland" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(value).toHaveText("Pacific/Auckland");
  });

  test("dialog: the focus stays in the window and returns", async ({
    page,
  }) => {
    const install = page.getByRole("button", { name: "Install Weather" });
    await install.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Install Weather?" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(
      "The installation needs 312 KiB. The files of the board stay.",
    );
    await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
    for (const key of ["Tab", "Tab", "Tab", "Shift+Tab"]) {
      await page.keyboard.press(key);
      await expect(dialog.locator(":focus")).toHaveCount(1);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(install).toBeFocused();
  });

  test("tabs, radio group, checkbox and collapsible", async ({ page }) => {
    await page.getByRole("tab", { name: "Linux" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "macOS" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("tabpanel", { name: "macOS" })).toHaveText(
      "The serial port needs no change.",
    );

    await page.getByRole("radio", { name: "WT32-SC01", exact: true }).focus();
    await page.keyboard.press("ArrowDown");
    await expect(
      page.getByRole("radio", { name: "WT32-SC01 Plus" }),
    ).toBeChecked();

    const open = page.getByRole("checkbox");
    await open.focus();
    await page.keyboard.press("Space");
    await expect(open).toBeChecked();

    const log = page.getByRole("button", { name: "Log", exact: true });
    await log.focus();
    await page.keyboard.press("Enter");
    await expect(log).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("0.0 s: Connect to the board")).toBeVisible();
  });
});

test("reduced motion stops each transition and animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openDialog(page);
  const moving = await page.evaluate(
    () =>
      [...document.querySelectorAll("[data-slot]")].filter((at) => {
        const { transitionProperty, animationName } = getComputedStyle(at);
        return transitionProperty !== "none" || animationName !== "none";
      }).length,
  );
  expect(moving).toBe(0);
});

test("forced colours keep each part that is only a background", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" });
  const canvas = await page.evaluate(() => {
    const at = document.body.appendChild(document.createElement("i"));
    at.style.background = "Canvas";
    const { backgroundColor } = getComputedStyle(at);
    at.remove();
    return backgroundColor;
  });
  for (const part of [
    '[data-slot="radio-group-item"][data-checked] span span',
    '[data-slot="progress-indicator"]',
    '.xila-bar [data-tone="signal"]',
    '.xila-bar [data-tone="strong"]',
    '.xila-bar [data-tone="quiet"]',
    '.xila-bar-legend [data-tone="strong"]',
  ])
    expect(
      await styleOf(page.locator(part).first(), "background-color"),
      part,
    ).not.toBe(canvas);
  const markers = await page
    .locator(
      '.xila-navigation a[aria-current], .xila-go, .xila-rows a, [data-slot="tabs-trigger"][data-active]',
    )
    .evaluateAll((all) =>
      all.map((at) => getComputedStyle(at, "::after").backgroundColor),
    );
  expect(markers).toHaveLength(8);
  expect(markers).not.toContain(canvas);
});

test("the text grows with the font size of the browser", async ({ page }) => {
  const parts = page.locator(
    ':is(.group\\/button, [data-slot="field-label"], [data-slot="table-head"], .xila-navigation a, .xila-bar-legend li)',
  );
  const sizes = () =>
    parts.evaluateAll((all) =>
      all.map((at) => parseFloat(getComputedStyle(at).fontSize)),
    );
  const before = await sizes();
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  const after = await sizes();
  expect(after).toEqual(before.map((size) => size * 2));
});

test("a rule of the page for lists does not change the legend", async ({
  page,
}) => {
  const entries = page.locator(".xila-bar-legend li");
  const tops = () =>
    entries.evaluateAll((all) =>
      all.map((at) => [
        at.getBoundingClientRect().height,
        getComputedStyle(at).fontSize,
        getComputedStyle(at).marginTop,
      ]),
    );
  const before = await tops();
  await page.evaluate(() => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(
      "main li { font-size: 15px } main li + li { margin-top: 4px }",
    );
    document.adoptedStyleSheets.push(sheet);
  });
  expect(await tops()).toEqual(before);
});

test("a wide table scrolls in its container and breaks no word", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  const table = page.getByRole("table", { name: "Files" });
  const [hidden, lines] = await table.evaluate((at) => [
    at.parentElement!.scrollWidth - at.parentElement!.clientWidth,
    [...at.querySelectorAll("td")].map((cell) => {
      const text = document.createRange();
      text.selectNodeContents(cell);
      return new Set([...text.getClientRects()].map(({ bottom }) => bottom))
        .size;
    }),
  ]);
  expect(hidden).toBeGreaterThan(0);
  // The other cells have places where a line can end, in Firefox also a path.
  expect(lines.filter((_, index) => index % 4 === 0)).toEqual([1, 1]);
});

test("a finger has a target of 44 pixels", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  for (const name of ["Update", "Remove", "Menu", "Copy"]) {
    const box = await page.getByRole("button", { name }).first().boundingBox();
    // Firefox gives the height with a rounding error.
    expect(box?.height).toBeCloseTo(44);
    expect(box?.width).toBeGreaterThanOrEqual(44);
  }
  // The list grows when it opens.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openSelect(page);
  const item = await page.getByRole("option").first().boundingBox();
  expect(item?.height).toBeCloseTo(44);
});
