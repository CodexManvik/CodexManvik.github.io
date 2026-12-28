import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  base: "/",
  plugins: [react()],
  server: { port: 3000 },
  build: {
    manifest: true, // scripts/prerender.mjs reads it to link the services pages' CSS
    // The demo sites are separate pages: the portfolio never loads their code, styles, fonts or photos.
    rollupOptions: isSsrBuild ? undefined : { input: ["index.html", "demos/dental/index.html", "demos/gym/index.html", "demos/restaurant/index.html"] },
  },
}));
