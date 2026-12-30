import { expect, it } from "vitest";

import { parseCliArgs } from "../../src/utils/parse-cli-args.js";
import { mockedInvalidCliOptions } from "./fixtures/mocked-invalid-cli-options.js";
import { mockedParseArgsOptionsConfig } from "./fixtures/mocked-parse-args-options-config.js";
import { mockedValidCliOptions } from "./fixtures/mocked-valid-cli-options.js";

it.each(mockedInvalidCliOptions)(
  "should throw an error when parsing invalid CLI options ($args)",
  ({ args, expectedErrorMessage }) => {
    expect(() => parseCliArgs(args, mockedParseArgsOptionsConfig)).toThrow(expectedErrorMessage);
  }
);
it.each(mockedValidCliOptions)("should parse $args and return $expected", ({ args, expected }) => {
  expect(parseCliArgs(args, mockedParseArgsOptionsConfig)).toEqual(expected);
});
