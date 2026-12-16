// Server entry used only at build time (scripts/prerender.mjs) to render
// each route to static HTML. The browser never loads this file.
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./lib/theme.jsx";
import App, { preloadAllRoutes } from "./App.jsx";
import { allRoutes } from "./routes.js";

import { POSTS } from "./data/posts.js";

export { allRoutes, POSTS, preloadAllRoutes };

export function render(url) {
  const helmetContext = {};
  const html = renderToString(
    <React.StrictMode>
      <ThemeProvider>
        <HelmetProvider context={helmetContext}>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </HelmetProvider>
      </ThemeProvider>
    </React.StrictMode>
  );
  return { html, helmet: helmetContext.helmet };
}
