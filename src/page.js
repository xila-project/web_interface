// The script of a page, for its <head>. It selects the theme of the last visit
// before the browser draws the page, and it works for each `ThemeButton` and
// `SiteHeader`, also in plain HTML. A frame with a sandbox has no store: the
// page then follows the system.
{
  const root = document.documentElement;
  const isTheme = (name) => name === "light" || name === "dark";

  try {
    const theme = localStorage.getItem("theme");
    if (isTheme(theme)) root.dataset.theme = theme;
  } catch {
    // No store.
  }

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

  document.addEventListener("click", ({ target }) => {
    const at = target.closest(
      '[data-xila-theme], .xila-menu a, [command="show-modal"]',
    );
    if (!at) return;
    if (at.matches("[data-xila-theme]")) changeTheme();
    // A link to a view of the same page, or a page that comes back from the
    // history of the browser, must not show the open menu.
    else if (at.matches("a")) at.closest("dialog").close();
    // For a browser that does not know `command`.
    else if (!("commandForElement" in at))
      document.getElementById(at.getAttribute("commandfor")).showModal();
  });
}
