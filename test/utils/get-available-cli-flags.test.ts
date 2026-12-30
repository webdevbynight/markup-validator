import { expect, it, vi } from "vitest";

import { getAvailableCliFlags } from "../../src/utils/get-available-cli-flags.js";
import { mockedParseArgsOptionsConfig } from "./fixtures/mocked-parse-args-options-config.js";

vi.mock("../../src/constants.js", () => ({
  AVAILABLE_CLI_FLAGS: {
    files: {
      cliFlagName: "files",
      flag: "--files",
      alias: "-f",
      description: "Files to validate",
      type: "array"
    },
    paths: {
      cliFlagName: "paths",
      flag: "--paths",
      alias: "-p",
      description: "Folders to include for validation",
      type: "array"
    },
    exclude: {
      cliFlagName: "exclude",
      flag: "--exclude",
      alias: "-e",
      description: "Paths to skip",
      type: "array"
    },
    languages: {
      cliFlagName: "languages",
      flag: "--languages",
      alias: "-l",
      description: "Languages to validate",
      type: "array"
    },
    dryRun: {
      cliFlagName: "dryRun",
      flag: "--dry-run",
      alias: "-d",
      description: "Bypass validation",
      type: "boolean"
    },
    ignoreLevel: {
      cliFlagName: "ignoreLevel",
      flag: "--ignore-level",
      alias: "-i",
      description: "Ignore this level and the lower ones",
      type: "string"
    },
    version: {
      cliFlagName: "version",
      flag: "--version",
      alias: "-v",
      description: "Show version number",
      type: "boolean"
    },
    help: {
      cliFlagName: "help",
      flag: "--help",
      alias: "-h",
      description: "Show help",
      type: "boolean"
    }
  }
}));

it("should get the available CLI flags and return them in the appropriate format", () => {
  expect(getAvailableCliFlags()).toStrictEqual(mockedParseArgsOptionsConfig);
});
