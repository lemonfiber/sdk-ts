import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "client",
          include: ["src/**/*.test.ts"],
          setupFiles: ["src/routed.setup.ts"],
        },
      },
      {
        test: {
          name: "scripts",
          include: ["scripts/**/*.test.mjs"],
        },
      },
    ],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.setup.ts", "src/index.ts", "src/contract.ts"],
      reporter: ["text", "lcov"],
      thresholds: { lines: 100, statements: 100, branches: 100, functions: 100 },
    },
  },
});
