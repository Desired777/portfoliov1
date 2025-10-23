import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client/src"),
      "@shared": path.resolve(__dirname, "shared"),
      "@assets": path.resolve(__dirname, "attached_assets"),
    },
  },
  root: path.resolve(__dirname, "client"), // keep client folder as root
  base: './', // 👈 important for Pages
  build: {
    outDir: path.resolve(__dirname, "dist"), // move build to dist root
    emptyOutDir: true,
  },
});