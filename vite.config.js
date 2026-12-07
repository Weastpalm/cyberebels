import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  ssr: {
    // Bundle this CJS package into the build-time server render
    // (scripts/prerender.mjs) so its named exports resolve under Node ESM.
    noExternal: ["react-helmet-async"],
  },
});
