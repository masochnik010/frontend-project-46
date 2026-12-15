import { expect, test } from "vitest";
import path from "path";
import genDiff from "./src/index.js";

test.each([
  ["json", "__fixtures__"],
  ["yml", ""],
])("genDiff flat %s", (format, dir) => {
  const filepath1 = path.join(import.meta.dirname, dir, `file1.${format}`);
  const filepath2 = path.join(import.meta.dirname, dir, `file2.${format}`);
  const expected = `{
  - follow: false
    host: hexlet.io
  - proxy: 123.234.53.22
  - timeout: 50
  + timeout: 20
  + verbose: true
}`;

  expect(genDiff(filepath1, filepath2)).toEqual(expected);
});
