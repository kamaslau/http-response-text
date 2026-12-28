import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
  globalIgnores(["dist/"]),

  // Custom rules
  {
    rules: {
      "no-unused-vars": "warn", // Downgraded from error
    },
  },
);
