// Sets the theme that the user selected before the browser draws the page. A
// frame with a sandbox has no store: the page then follows the system.
try {
  const theme = localStorage.getItem("theme");
  if (theme === "light" || theme === "dark")
    document.documentElement.dataset.theme = theme;
} catch {
  // No store.
}
