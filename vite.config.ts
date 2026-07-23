import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Plain Vite + React SPA config.
// Runs anywhere Node/Vite runs (including Termux) with `npm run dev`.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Vite 8 resolves tsconfig `paths` (the "@/*" alias) natively.
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
});
