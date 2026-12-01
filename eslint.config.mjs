import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
  globalIgnores(["dist/"]),

  // Customed rules
  {
    rules: {
      "no-unused-vars": "warn", // Downgraded from error
    },
  },
);
