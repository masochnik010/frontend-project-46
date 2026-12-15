import sortBy from 'lodash/sortBy.js';
import union from 'lodash/union.js';
import isPlainObject from 'lodash/isPlainObject.js';
import isEqual from 'lodash/isEqual.js';

const buildDiff = (data1, data2) => {
  const keys = sortBy(union(Object.keys(data1), Object.keys(data2)));

  return keys.map((key) => {
    if (!Object.hasOwn(data1, key)) {
      return { key, type: 'added', value: data2[key] };
    }
    if (!Object.hasOwn(data2, key)) {
      return { key, type: 'deleted', value: data1[key] };
    }
    if (isPlainObject(data1[key]) && isPlainObject(data2[key])) {
      return {
        key,
        type: 'nested',
        children: buildDiff(data1[key], data2[key]),
      };
    }
    if (!isEqual(data1[key], data2[key])) {
      return {
        key,
        type: 'changed',
        value1: data1[key],
        value2: data2[key],
      };
    }
    return { key, type: 'unchanged', value: data1[key] };
  });
};

export default buildDiff;
