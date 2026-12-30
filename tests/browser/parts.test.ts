import { expect, test, type Page } from "@playwright/test";

import { checkView, collectErrors, styleOf } from "./helpers.ts";

const menuOf = (page: Page) => page.getByRole("dialog", { name: "Menu" });
const openMenu = async (page: Page) => {
  await page.getByRole("button", { name: "Menu" }).click();
  await expect(menuOf(page)).toBeVisible();
};

let errors: string[];

test.beforeEach(async ({ page }) => {
  errors = collectErrors(page);
  await page.setViewportSize({ width: 390, height: 900 });
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

test("the open menu at each width and theme", async ({ page }) => {
  await page.goto("/");
  await openMenu(page);
  await checkView(page);
});

test("the menu closes with its button, Escape and a link", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  await openMenu(page);
  await expect(
    menuOf(page).getByRole("button", { name: "Close the menu" }),
  ).toBeFocused();
  // The page behind the menu stays where it is.
  expect(await styleOf(page.locator("html"), "overflow")).toBe("hidden");
  await page.keyboard.press("Enter");
  await expect(menuOf(page)).toBeHidden();
  await expect(button).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(menuOf(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menuOf(page)).toBeHidden();
  await openMenu(page);
  await menuOf(page).getByRole("link", { name: "Packages" }).click();
  await expect(menuOf(page)).toBeHidden();
  await expect(page).toHaveURL(/#packages$/);
});

test("the menu opens in a browser without commands", async ({ page }) => {
  await page.addInitScript(() => {
    delete (HTMLButtonElement.prototype as { commandForElement?: unknown })
      .commandForElement;
    document.addEventListener("command", (event) => event.preventDefault(), {
      capture: true,
    });
  });
  await page.goto("/");
  await openMenu(page);
});

test("the theme button of the menu changes the theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await openMenu(page);
  const menu = menuOf(page);
  await menu.getByRole("button", { name: "Use the light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(
    menu.getByRole("button", { name: "Use the dark theme" }),
  ).toBeFocused();
});

test("a wide header has the links, and a narrow one has the menu", async ({
  page,
}) => {
  await page.goto("/");
  const links = page.getByRole("navigation", { name: "Site", exact: true });
  const menu = page.getByRole("button", { name: "Menu" });
  await expect(links).toBeHidden();
  await expect(menu).toBeVisible();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(links).toBeVisible();
  await expect(menu).toBeHidden();
  // A large text needs more space.
  await page.evaluate(() => (document.documentElement.style.fontSize = "150%"));
  await expect(links).toBeHidden();
  await expect(menu).toBeVisible();
});

test("a row of a table is a list on a phone", async ({ page }) => {
  await page.goto("/");
  const cells = page.getByLabel("Devices").locator("td");
  const label = (index: number) =>
    cells.nth(index).evaluate((at) => getComputedStyle(at, "::before").content);
  expect(await label(1)).toMatch(/^"Board resource"/);
  // An empty cell says nothing.
  await expect(cells.nth(5)).toBeHidden();
  await page.setViewportSize({ width: 1024, height: 900 });
  expect(await label(1)).toMatch(/^(none|normal)$/);
  await expect(cells.nth(5)).toBeVisible();
});

test("each square has the same size", async ({ page }) => {
  await page.goto("/");
  // 200 and 15 squares in columns of 6.
  const parts = await page
    .locator(".xila-squares [data-tone]")
    .evaluateAll((all) =>
      all.map((at) => {
        const style = getComputedStyle(at);
        const [columns = 0, rows = 0] = ["--width", "--height"].map((name) =>
          Number(style.getPropertyValue(name)),
        );
        const { width, height } = at.getBoundingClientRect();
        return {
          squares: columns * rows,
          sizes: [width / (columns - 0.1), height / (rows - 0.1)],
        };
      }),
    );
  expect(parts.map(({ squares }) => squares)).toEqual([198, 2, 12, 3]);
  const sizes = parts.flatMap(({ sizes }) => sizes);
  expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThan(0.1);
});
