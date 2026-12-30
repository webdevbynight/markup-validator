import type { ParseArgsOptionsConfig } from "node:util";

import { AVAILABLE_CLI_FLAGS } from "../constants.js";

/**
 * Gets the available CLI flags.
 * @return An object containing the available CLI flags formatted for options config in the `parseArgs` function from `node:util`.
 */
export const getAvailableCliFlags = (): ParseArgsOptionsConfig => {
  const options: ParseArgsOptionsConfig = {};
  for (const cliFlag of Object.values(AVAILABLE_CLI_FLAGS)) {
    const { flag, type } = cliFlag;
    const alias = "alias" in cliFlag ? cliFlag.alias : null;
    const option = flag.replace(/^-+/, "");
    const optionType = type === "boolean" ? type : "string";
    options[option] = {
      type: optionType,
      ...(type === "array" ? { multiple: true } : {}),
      ...(alias ? { short: alias.replace("-", "") } : {})
    };
  }
  return options;
};
