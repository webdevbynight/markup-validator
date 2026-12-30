export const mockedInvalidCliOptions = [
  {
    args: ["--files", "docs/index.html", "--an-option-that-does-not-exist"],
    expectedErrorMessage: "Unknown option '--an-option-that-does-not-exist'"
  },
  {
    args: ["--ignore-level"],
    expectedErrorMessage: "Option '-i, --ignore-level <value>' argument missing"
  },
  {
    args: ["--dry-run=yes"],
    expectedErrorMessage: "Option '-d, --dry-run' does not take an argument"
  },
  {
    args: ["positional"],
    expectedErrorMessage: "Unexpected argument positional"
  },
  {
    args: ["--", "foo"],
    expectedErrorMessage: "Unexpected argument foo"
  },
  {
    args: ["--ignore-level", ""],
    expectedErrorMessage: "The option --ignore-level must not be empty"
  },
  {
    args: ["--ignore-level", " "],
    expectedErrorMessage: "The option --ignore-level must not be empty"
  },
  {
    args: ["--ignore-level="],
    expectedErrorMessage: "The option --ignore-level must not be empty"
  },
  {
    args: ["--files", "docs/index.html", ""],
    expectedErrorMessage: "The option --files cannot have an empty value"
  },
  {
    args: ["--files", "docs/index.html", " "],
    expectedErrorMessage: "The option --files cannot have an empty value"
  },
  {
    args: ["--languages", "html", "js"],
    expectedErrorMessage: "Invalid value(s) for the option --languages: js"
  },
  {
    args: ["--ignore-level", "error"],
    expectedErrorMessage: "Invalid value for the option --ignore-level: error"
  },
  {
    args: ["--ignore-level", "NULL"],
    expectedErrorMessage: "Invalid value for the option --ignore-level: NULL"
  }
];
