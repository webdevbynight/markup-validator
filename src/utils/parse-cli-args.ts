import type { ParseArgsOptionsConfig } from "node:util";
import type { MarkupValidatorOptions } from "../types.js";

import { parseArgs } from "node:util";

import { isArrayOfStrings } from "./is-array-of-strings.js";
import { isValidIgnoreLevel } from "./is-valid-ignore-level.js";
import { isValidLanguage } from "./is-valid-language.js";

import { EXTENSIONS_PER_LANGUAGE, IGNORE_LEVELS } from "../constants.js";

/**
 * Parses CLI args.
 * @param args - The CLI args to parse.
 * @param options - The options to use when parsing the CLI args.
 * @return The parsed CLI args.
 */
export const parseCliArgs = (
  args: string[],
  options: ParseArgsOptionsConfig
): MarkupValidatorOptions => {
  const { values, tokens } = parseArgs({ args, options, tokens: true, allowPositionals: true });
  const multipleOptionNames = new Set(
    Object.entries(options)
      .filter(([_, optionConfig]) => optionConfig.type === "string" && optionConfig.multiple)
      .map(([optionName]) => optionName)
  );
  const multipleOptionValues = new Map<string, string[]>();
  let currentMultipleOption: string | null = null;
  for (const token of tokens) {
    const { kind } = token;
    switch (kind) {
      case "option":
        if (token.value !== undefined && !token.value.trim().length) {
          throw new Error(`The option --${token.name} must not be empty.`);
        }
        currentMultipleOption = multipleOptionNames.has(token.name) ? token.name : null;
        if (currentMultipleOption) {
          const optionValues = multipleOptionValues.get(currentMultipleOption) ?? [];
          if (token.value !== undefined) optionValues.push(token.value);
          multipleOptionValues.set(currentMultipleOption, optionValues);
        }
        break;
      case "positional": {
        if (!currentMultipleOption) {
          throw new Error(`Unexpected argument ${token.value}.`);
        }
        if (!token.value.trim().length) {
          throw new Error(`The option --${currentMultipleOption} cannot have an empty value.`);
        }
        const optionValues = multipleOptionValues.get(currentMultipleOption) ?? [];
        optionValues.push(token.value);
        multipleOptionValues.set(currentMultipleOption, optionValues);
        break;
      }
      case "option-terminator":
        currentMultipleOption = null;
        break;
    }
  }
  for (const [optionName, optionValues] of multipleOptionValues) {
    values[optionName] = optionValues;
  }
  const parsedOptions: MarkupValidatorOptions = {};
  for (const [optionName, value] of Object.entries(values)) {
    const key = optionName.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
    switch (key) {
      case "files":
      case "paths":
      case "exclude":
        if (isArrayOfStrings(value)) parsedOptions[key] = value;
        break;
      case "languages": {
        if (!isArrayOfStrings(value)) break;
        const invalidLanguages = value.filter(language => !isValidLanguage(language));
        if (invalidLanguages.length) {
          const acceptedValues = new Intl.ListFormat("en-GB", {
            style: "long",
            type: "conjunction"
          }).format(Object.keys(EXTENSIONS_PER_LANGUAGE));
          throw new Error(
            `Invalid value(s) for the option --languages: ${invalidLanguages.join(", ")}. Accepted values are ${acceptedValues}.`
          );
        }
        parsedOptions.languages = [...new Set(value.filter(isValidLanguage))];
        break;
      }
      case "dryRun":
        if (typeof value === "boolean") parsedOptions.dryRun = value;
        break;
      case "ignoreLevel":
        if (value === "null") {
          parsedOptions.ignoreLevel = null;
          break;
        }
        if (!isValidIgnoreLevel(value)) {
          const acceptedValues = new Intl.ListFormat("en-GB", {
            style: "long",
            type: "conjunction"
          }).format(IGNORE_LEVELS.map(String));
          throw new Error(
            `Invalid value for the option --ignore-level: ${String(value)}. Accepted values are ${acceptedValues}.`
          );
        }
        parsedOptions.ignoreLevel = value;
        break;
      default:
        break;
    }
  }
  return parsedOptions;
};
