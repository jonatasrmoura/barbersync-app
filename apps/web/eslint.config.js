import reactConfig from "@barbersync/eslint-config/react.js";

export default [
  ...reactConfig,
  {
    ignores: ["dist/**", "node_modules/**"]
  }
];
