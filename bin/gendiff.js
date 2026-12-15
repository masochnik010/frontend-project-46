#!/usr/bin/env node

import { parseArgs } from "node:util";
import genDiff from "../src/index.js";

const helpText = `
  Usage: gendiff [options] <filepath1> <filepath2>

  Compares two configuration files and shows a difference.

  Options:
    -V, --version        output the version number
    -f, --format <type>  output format (default: "stylish")
    -h, --help           display help for command
`;

const options = {
  version: {
    type: "boolean",
    short: "V",
  },
  format: {
    type: "string",
    short: "f",
    default: "stylish",
  },
  help: {
    type: "boolean",
    short: "h",
  },
};

const { values, positionals } = parseArgs({
  options,
  allowPositionals: true,
});

if (values.help) {
  console.log(helpText);
  process.exit(0);
}

if (values.version) {
  console.log("1.0.0");
  process.exit(0);
}

const [filepath1, filepath2] = positionals;
console.log(genDiff(filepath1, filepath2, values.format));
