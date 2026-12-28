import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
// The publish-date gate (src/content/release-schedule.json): held pages never reach the bundle.
import { releaseGatePlugin } from "./scripts/release.mjs";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [releaseGatePlugin(), react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    // CJS packages that must be bundled for the prerender build to import them
    noExternal: ["react-helmet-async"],
  },
}));
