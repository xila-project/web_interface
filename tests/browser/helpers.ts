import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page } from "@playwright/test";

const WIDTHS = [320, 390, 768, 1024, 1440] as const;
const THEMES = ["light", "dark"] as const;

/**
 * Checks the page at each width in both themes: no horizontal scroll, and no
 * accessibility fault that axe finds. `exception` is a rule of axe.
 */
export async function checkView(
  page: Page,
  {
    exception,
    widths = WIDTHS,
  }: { exception?: string; widths?: readonly number[] } = {},
): Promise<void> {
  for (const theme of THEMES) {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      // An open list moves after the page has its new width.
      await expect
        .poll(
          () =>
            page.evaluate(
              () =>
                document.documentElement.scrollWidth -
                document.documentElement.clientWidth,
            ),
          { message: `horizontal scroll at ${width} pixels` },
        )
        .toBe(0);
      const axe = new AxeBuilder({ page });
      if (exception) axe.disableRules(exception);
      const { violations } = await axe.analyze();
      expect(
        violations.flatMap(({ nodes }) => nodes.map((n) => n.failureSummary)),
        `${theme} theme at ${width} pixels`,
      ).toEqual([]);
    }
  }
}

/** Collects each error of the page, with the violations of its policy. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      errors.push(message.text());
  });
  return errors;
}

/** Collects each request that does not go to the server of the page. */
export function collectForeignRequests(page: Page, server = ""): string[] {
  const addresses: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith(server)) addresses.push(request.url());
  });
  return addresses;
}

/** A value of the computed style, for example `background-color`. */
export function styleOf(at: Locator, name: string): Promise<string> {
  return at.evaluate(
    (element, name) => getComputedStyle(element).getPropertyValue(name),
    name,
  );
}
