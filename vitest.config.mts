import { defineConfig } from "vitest/config";

// ตั้งค่า Vitest (ตัวรันเทสต์)
export default defineConfig({
  resolve: {
    tsconfigPaths: true, // ให้ import "@/..." ใช้ได้ในเทสต์ เหมือนในแอป
  },
  oxc: {
    jsx: { runtime: "automatic" }, // แปลง JSX/TSX โดยไม่ต้อง import React
  },
  test: {
    environment: "jsdom", // จำลอง browser (มี document, window)
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
