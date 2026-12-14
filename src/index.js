import fs from "fs";
import path from "path";

const readFile = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath);
  return JSON.parse(fs.readFileSync(fullPath, "utf-8"));
};

const genDiff = (filepath1, filepath2) => {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);

  const keys = Array.from(
    new Set([...Object.keys(data1), ...Object.keys(data2)]),
  ).sort();

  const lines = keys.map((key) => {
    if (!Object.hasOwn(data1, key)) {
      return `  + ${key}: ${data2[key]}`;
    }
    if (!Object.hasOwn(data2, key)) {
      return `  - ${key}: ${data1[key]}`;
    }
    if (data1[key] !== data2[key]) {
      return `  - ${key}: ${data1[key]}\n  + ${key}: ${data2[key]}`;
    }
    return `    ${key}: ${data1[key]}`;
  });

  return `{\n${lines.join("\n")}\n}`;
};

export default genDiff;
