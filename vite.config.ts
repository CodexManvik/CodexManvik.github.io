import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  plugins: [react()],
  server: { port: 3000 },
  build: { manifest: true }, // scripts/prerender.mjs reads it to link the services page CSS
});
