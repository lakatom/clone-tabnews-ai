import { defineConfig } from "lint-staged/config";

// Os globs não se sobrepõem para evitar que ESLint e Prettier
// editem o mesmo arquivo ao mesmo tempo.
export default defineConfig({
  "*.{js,jsx,mjs,cjs}": [
    "eslint --fix --max-warnings=0 --no-warn-ignored",
    "prettier --write",
  ],
  "!(*.js|*.jsx|*.mjs|*.cjs)": "prettier --write --ignore-unknown",
});
