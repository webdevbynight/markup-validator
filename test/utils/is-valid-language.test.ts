import { expect, it } from "vitest";

import { isValidLanguage } from "../../src/utils/is-valid-language.js";

it.each(["js", "ts", "sass", "scss"])("should return false for %s", language => {
  expect(isValidLanguage(language)).toBe(false);
});
it.each(["html", "css", "svg", "mathml"])("should return true for %s", language => {
  expect(isValidLanguage(language)).toBe(true);
});
