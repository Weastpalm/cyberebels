// Applies the saved theme before the page paints (kept in its own file so the
// Content-Security-Policy in netlify.toml can forbid inline scripts).
(function () {
  try {
    var t = localStorage.getItem("cyberebels-theme");
    if (t !== "light" && t !== "dark" && t !== "hacker") t = "dark";
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) { document.documentElement.setAttribute("data-theme", "dark"); }
})();
