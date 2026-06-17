import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "path"

// Eigene Vitest-Config (ohne den Crucible-Proxy-Plugin aus vite.config.ts)
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
})
