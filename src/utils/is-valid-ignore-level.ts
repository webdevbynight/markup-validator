import type { IgnoreLevel } from "../types.js";

/**
 * Checks if the given value is a valid ignore level.
 * @param value - The value to check.
 * @return `true` if the value is a valid ignore level, `false` otherwise.
 */
export const isValidIgnoreLevel = (value: unknown): value is NonNullable<IgnoreLevel> => {
  const acceptedNonNullIgnoreLevels: string[] = ["info", "warning"];
  return typeof value === "string" && acceptedNonNullIgnoreLevels.includes(value);
};
