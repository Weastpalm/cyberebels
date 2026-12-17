import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./lib/theme.jsx";
import App, { preloadRoute } from "./App.jsx";
// Self-hosted fonts (no Google Fonts request blocking the first paint).
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./index.css";

// Load the current page's JS chunk first, so the prerendered HTML is replaced
// by the same page rather than a blank loading state.
preloadRoute(window.location.pathname)
  .catch(() => {})
  .then(() => {
    ReactDOM.createRoot(document.getElementById("root")).render(
      <React.StrictMode>
        <ThemeProvider>
          <HelmetProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </HelmetProvider>
        </ThemeProvider>
      </React.StrictMode>
    );
  });
