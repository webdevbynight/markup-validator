import type { ParseArgsOptionsConfig } from "node:util";

export const mockedParseArgsOptionsConfig: ParseArgsOptionsConfig = {
  files: {
    type: "string",
    multiple: true,
    short: "f"
  },
  paths: {
    type: "string",
    multiple: true,
    short: "p"
  },
  exclude: {
    type: "string",
    multiple: true,
    short: "e"
  },
  languages: {
    type: "string",
    multiple: true,
    short: "l"
  },
  "dry-run": {
    type: "boolean",
    short: "d"
  },
  "ignore-level": {
    type: "string",
    short: "i"
  },
  version: {
    type: "boolean",
    short: "v"
  },
  help: {
    type: "boolean",
    short: "h"
  }
};
