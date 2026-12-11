/*
 * What: Build configuration: React plugin, dist output and relative asset paths.
 * Why it exists: The relative base is what lets the finished site work from a GitHub Pages subpath.
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
