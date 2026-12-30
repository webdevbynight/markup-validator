import type { MarkupValidatorOptions } from "../../../src/types.js";

export const mockedValidCliOptions: { args: string[]; expected: MarkupValidatorOptions }[] = [
  {
    args: [],
    expected: {}
  },
  {
    args: ["--files", "docs/index.html", "docs/styles.css", "docs/icon.svg", "docs/formula.mml"],
    expected: { files: ["docs/index.html", "docs/styles.css", "docs/icon.svg", "docs/formula.mml"] }
  },
  {
    args: ["-f", "docs/index.html", "docs/styles.css", "docs/icon.svg", "docs/formula.mml"],
    expected: { files: ["docs/index.html", "docs/styles.css", "docs/icon.svg", "docs/formula.mml"] }
  },
  {
    args: ["--paths", "docs", "--exclude", "build", "tmp"],
    expected: { paths: ["docs"], exclude: ["build", "tmp"] }
  },
  {
    args: ["-p", "docs", "--exclude", "build", "tmp"],
    expected: { paths: ["docs"], exclude: ["build", "tmp"] }
  },
  {
    args: ["--languages", "html", "svg", "mathml"],
    expected: { languages: ["html", "svg", "mathml"] }
  },
  {
    args: ["-l", "html", "svg", "mathml"],
    expected: { languages: ["html", "svg", "mathml"] }
  },
  {
    args: ["--dry-run"],
    expected: { dryRun: true }
  },
  {
    args: ["-d"],
    expected: { dryRun: true }
  },
  {
    args: ["--ignore-level", "info"],
    expected: { ignoreLevel: "info" }
  },
  {
    args: ["-i", "warning"],
    expected: { ignoreLevel: "warning" }
  },
  {
    args: ["--ignore-level", "null"],
    expected: { ignoreLevel: null }
  },
  {
    args: ["-i", "null"],
    expected: { ignoreLevel: null }
  },
  {
    args: ["--languages", "html", "html", "css"],
    expected: { languages: ["html", "css"] }
  },
  {
    args: ["-di", "warning", "--paths", "docs"],
    expected: { dryRun: true, ignoreLevel: "warning", paths: ["docs"] }
  }
];
