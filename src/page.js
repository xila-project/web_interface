// The script of a page, for its <head>. It selects the theme of the last visit
// before the browser draws the page, and it works for each `ThemeButton` and
// `SiteHeader`, also in plain HTML. A frame with a sandbox has no store: the
// page then follows the system.
{
  const root = document.documentElement;
  const isTheme = (name) => name === "light" || name === "dark";

  const readTheme = () => {
    try {
      const theme = localStorage.getItem("theme");
      if (isTheme(theme)) root.dataset.theme = theme;
    } catch {
      // No store.
    }
  };
  readTheme();
  // A page that comes back from the history of the browser has its old theme.
  addEventListener("pageshow", ({ persisted }) => persisted && readTheme());

  const changeTheme = () => {
    const isDark = isTheme(root.dataset.theme)
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      // No store.
    }
  };

  document.addEventListener("click", (event) => {
    const at = event.target.closest(
      '[data-xila-theme], .xila-menu a, [command="show-modal"]',
    );
    if (!at) return;
    if (at.matches("[data-xila-theme]")) changeTheme();
    // A link to a view of the same page, or a page that comes back from the
    // history of the browser, must not show the open menu. With one of these
    // keys, the link opens in another tab.
    else if (at.matches("a")) {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey)
        at.closest("dialog").close();
    }
    // For a browser that does not know `command`.
    else if (!("commandForElement" in at))
      document.getElementById(at.getAttribute("commandfor")).showModal();
  });

  // The Back button of the browser can show another view of the same page.
  addEventListener("popstate", () =>
    document.querySelector(".xila-menu[open]")?.close(),
  );

  // A header that becomes wide has no menu button, so the menu closes.
  addEventListener("resize", () => {
    const menu = document.querySelector(".xila-menu[open]");
    const button = document.querySelector(".xila-menu-button");
    if (!menu || button.getClientRects().length > 0) return;
    menu.close();
    document.querySelector(".xila-header .xila-home").focus();
  });
}
