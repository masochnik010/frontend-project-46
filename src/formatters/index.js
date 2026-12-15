import fs from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildDiff from './buildDiff.js';
import format from './formatters/index.js';

const getFullPath = (filepath) => {
  if (typeof filepath !== 'string' || filepath.includes('\0')) {
    throw new Error('Invalid file path');
  }
  const baseDir = process.cwd();
  const resolvedPath = path.resolve(baseDir, filepath);
  const relative = path.relative(baseDir, resolvedPath);

  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`Access denied: ${filepath}`);
  }

  return resolvedPath;
};

const getFormat = (filepath) => path.extname(filepath).slice(1);
const readFile = (filepath) => fs.readFileSync(getFullPath(filepath), 'utf-8');

const getData = (filepath) => {
  const content = readFile(filepath);
  const formatName = getFormat(filepath);
  return parse(content, formatName);
};

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = getData(filepath1);
  const data2 = getData(filepath2);
  const diffTree = buildDiff(data1, data2);

  return format(diffTree, formatName);
};

export default genDiff;
