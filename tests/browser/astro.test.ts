import { expect, test } from "@playwright/test";

import {
  checkView,
  collectErrors,
  collectForeignRequests,
  styleOf,
} from "./helpers.ts";

test("the simple parts need no script", async ({ page, baseURL }) => {
  const errors = collectErrors(page);
  const foreignRequests = collectForeignRequests(page, baseURL);
  await page.goto("/plain/");
  expect(await page.locator("script").count()).toBe(0);
  const link = page.getByRole("link", { name: "Open the island" });
  expect(await styleOf(link, "background-color")).toBe("rgb(19, 20, 21)");
  const [firmware, free] = await page
    .locator('[data-slot="proportional-bar"] > *')
    .evaluateAll((parts) =>
      parts.map((part) => part.getBoundingClientRect().width),
    );
  expect((firmware ?? 0) / (free ?? 1)).toBeCloseTo(3, 1);
  await checkView(page);
  expect(errors).toEqual([]);
  expect(foreignRequests).toEqual([]);
});

test("the interactive parts work as islands", async ({ page, baseURL }) => {
  const errors = collectErrors(page);
  const foreignRequests = collectForeignRequests(page, baseURL);
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/island/");
  // The server does not know the theme, so the name changes after the start.
  await page.getByRole("button", { name: "Use the light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  // `theme.js` in the head selects it again before the islands start.
  await page.reload({ waitUntil: "commit" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const zone = page.getByRole("combobox", { name: "Time zone" });
  await zone.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("option", { name: "Europe/Paris" }),
  ).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(zone.locator('[data-slot="select-value"]')).toHaveText(
    "Europe/Podgorica",
  );
  expect(errors).toEqual([]);
  expect(foreignRequests).toEqual([]);
});
