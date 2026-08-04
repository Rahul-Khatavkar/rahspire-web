/* eslint-env node */
module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier", // must be last: disables stylistic rules that conflict with Prettier
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },
  settings: {
    react: { version: "detect" },
  },
  plugins: ["react", "react-hooks", "react-refresh", "@typescript-eslint"],
  ignorePatterns: ["dist", ".eslintrc.cjs", "node_modules"],
  rules: {
    // React 17+ JSX transform means React does not need to be in scope.
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off",

    // Enforce fast-refresh-safe component exports during development.
    "react-refresh/only-export-components": [
      "warn",
      { allowConstantExport: true },
    ],

    // Keep unused code visible rather than silently ignored.
    "@typescript-eslint/no-unused-vars": [
      "warn",
      { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
    ],

    // Encourage explicit typing at module boundaries without being
    // punitive about every inferred internal value.
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-explicit-any": "warn",
  },
};
