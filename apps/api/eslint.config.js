import nodeConfig from "@barbersync/eslint-config/node.js";

export default [
  ...nodeConfig,
  {
    ignores: ["dist/**", "node_modules/**"]
  }
];
