import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import genDiff from './src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '__fixtures__', filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').trim();

test.each(['json', 'yml'])('gendiff %s files', (ext) => {
  const filepath1 = getFixturePath(`file1.${ext}`);
  const filepath2 = getFixturePath(`file2.${ext}`);

  expect(genDiff(filepath1, filepath2)).toEqual(readFixture('expected_stylish.txt'));
  expect(genDiff(filepath1, filepath2, 'stylish')).toEqual(readFixture('expected_stylish.txt'));
  expect(genDiff(filepath1, filepath2, 'plain')).toEqual(readFixture('expected_plain.txt'));
  expect(genDiff(filepath1, filepath2, 'json')).toEqual(readFixture('expected_json.txt'));
});

test('unknown format throws error', () => {
  const filepath1 = getFixturePath('file1.json');
  const filepath2 = getFixturePath('file2.json');

  expect(() => genDiff(filepath1, filepath2, 'unknown')).toThrow("Unknown format: 'unknown'");
});
