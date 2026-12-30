import process from "node:process";

import { MarkupValidator } from "./markup-validator.js";
import { getAvailableCliFlags } from "./utils/get-available-cli-flags.js";
import { parseCliArgs } from "./utils/parse-cli-args.js";
import { showHelp } from "./utils/show-help.js";
import { showVersion } from "./utils/show-version.js";

/**
 * Runs the validator via the CLI.
 */
export const cli = async (): Promise<void> => {
  const { argv } = process;
  const args = argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    showHelp();
  } else if (args.includes("--version") || args.includes("-v")) {
    showVersion();
  } else {
    try {
      const options = getAvailableCliFlags();
      const validator = new MarkupValidator(parseCliArgs(args, options));
      await validator.validate();
    } catch (error) {
      console.error(error instanceof Error ? error.message : error);
      process.exit(1);
    }
  }
};
