import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: {
    outDir: "build",
    assetsDir: "static",
    // Images stay separate files, so that pages are small and images can be cached.
    assetsInlineLimit: 0,
    // Older iPhones and computers have to be able to show the page and a QR code.
    target: ["safari13", "firefox78"],
  },
  test: {
    environment: "jsdom",
    globals: true,
    mockReset: true,
    setupFiles: "src/setupTests.ts",
  },
});
