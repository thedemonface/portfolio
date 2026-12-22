import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // public/assets holds the design kit as plain files; Vite's own bundles go to /build so the two never mix
  build: { assetsDir: "build" },
  // the design checks keep headless Chrome profiles and screenshots in .taste-skill; never watch them
  server: { watch: { ignored: ["**/.taste-skill/**"] } },
});
