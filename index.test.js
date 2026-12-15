import fs from "node:fs";
import path from "node:path";
import { expect, test } from "vitest";
import genDiff from "./src/index.js";

const getFixturePath = (filename) =>
  path.join(import.meta.dirname, "__fixtures__", filename);
const readFile = (filename) =>
  fs.readFileSync(getFixturePath(filename), "utf-8").trim();

const expectedStylish = readFile("expected_stylish.txt");

test.each(["json", "yml"])("genDiff stylish %s", (format) => {
  const filepath1 = getFixturePath(`file1.${format}`);
  const filepath2 = getFixturePath(`file2.${format}`);

  expect(genDiff(filepath1, filepath2)).toEqual(expectedStylish);
});
