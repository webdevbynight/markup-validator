/**
 * Checks if the given value is an array of strings.
 * @param value - The value to check.
 * @return `true` if the value is an array of strings, `false` otherwise.
 */
export const isArrayOfStrings = (value: unknown): value is string[] => {
  return Array.isArray(value) && value.every(item => typeof item === "string");
};
