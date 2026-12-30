import { expect, it } from "vitest";

import { isValidIgnoreLevel } from "../../src/utils/is-valid-ignore-level.js";

it.each(["error", null, undefined])("should return `false` for %o", value => {
  expect(isValidIgnoreLevel(value)).toBe(false);
});
it.each(["info", "warning"])("should return `true` for %o", value => {
  expect(isValidIgnoreLevel(value)).toBe(true);
});
