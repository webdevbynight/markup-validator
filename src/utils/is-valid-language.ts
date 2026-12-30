import type { Language } from "../types.js";

import { EXTENSIONS_PER_LANGUAGE } from "../constants.js";

/**
 * Checks if the given value is a valid language.
 * @param value - The value to check.
 * @return `true` if the given value is a valid language, `false` otherwise.
 */
export const isValidLanguage = (value: string): value is Language => {
  return Object.keys(EXTENSIONS_PER_LANGUAGE).includes(value);
};
