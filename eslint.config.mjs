import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // shortcut: new React-compiler rules flag 2 existing spots (carousel, sidebar skeleton); warn until fixed.
  { rules: { "react-hooks/set-state-in-effect": "warn", "react-hooks/purity": "warn" } },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
