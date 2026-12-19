import { defineConfig } from "vite-plus";

export default defineConfig({
  test: { include: ["{apps,packages,scripts}/**/*.test.{ts,tsx}"] },
});
