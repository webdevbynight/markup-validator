import { expect, it } from "vitest";

import { isArrayOfStrings } from "../../src/utils/is-array-of-strings.js";

it.each([
  { array: [true, false], expected: false },
  { array: ["string", true], expected: false },
  { array: [["string", "string"], true], expected: false },
  { array: [["string", 1], false], expected: false },
  { array: [], expected: true },
  { array: ["string"], expected: true },
  { array: ["string", "string"], expected: true },
  { array: ["string", "string", "string"], expected: true }
])("should return `$expected` for $array", ({ array, expected }) => {
  expect(isArrayOfStrings(array)).toBe(expected);
});
