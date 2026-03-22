import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** En GitHub Pages (repo `usuario/portafolio`) la app vive en `/portafolio/`. Pasa VITE_BASE en el build. */
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react(), tailwindcss()],
});
