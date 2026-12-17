import { lazy } from "react";

// Route-level code splitting that doesn't flash.
//
// lazyPage(() => import("./pages/X.jsx")) returns a component that loads its
// page in its own JS chunk the first time it's shown. Call .preload() to fetch
// the chunk ahead of time: once it has loaded, the page renders straight away
// with no Suspense fallback. main.jsx preloads the current URL's page before
// the first render (so the prerendered HTML is swapped for the same content,
// never for a blank fallback), and the build-time prerender preloads every
// page so renderToString gets real HTML.
export default function lazyPage(load) {
  let Loaded = null;
  let pending = null;
  const preload = () => {
    if (!pending) {
      pending = load().then((m) => {
        Loaded = m.default;
        return m;
      });
    }
    return pending;
  };
  const Lazy = lazy(preload);
  function Page(props) {
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
  }
  Page.preload = preload;
  return Page;
}
