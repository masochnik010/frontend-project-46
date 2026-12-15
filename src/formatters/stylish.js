import isPlainObject from 'lodash/isPlainObject.js';

const spacesCount = 4;
const leftOffset = 2;

const getIndent = (depth) => ' '.repeat(depth * spacesCount - leftOffset);
const getBracketIndent = (depth) => ' '.repeat((depth - 1) * spacesCount);

const stringify = (value, depth) => {
  if (!isPlainObject(value)) {
    return `${value}`;
  }

  const lines = Object.entries(value).map(
    ([key, val]) => `${getIndent(depth + 1)}  ${key}: ${stringify(val, depth + 1)}`,
  );

  return ['{', ...lines, `${getBracketIndent(depth + 1)}}`].join('\n');
};

const formatStylish = (tree) => {
  const iter = (nodes, depth) => {
    const lines = nodes.map((node) => {
      const indent = getIndent(depth);

      switch (node.type) {
        case 'added':
          return `${indent}+ ${node.key}: ${stringify(node.value, depth)}`;
        case 'deleted':
          return `${indent}- ${node.key}: ${stringify(node.value, depth)}`;
        case 'unchanged':
          return `${indent}  ${node.key}: ${stringify(node.value, depth)}`;
        case 'changed':
          return [
            `${indent}- ${node.key}: ${stringify(node.value1, depth)}`,
            `${indent}+ ${node.key}: ${stringify(node.value2, depth)}`,
          ].join('\n');
        case 'nested':
          return `${indent}  ${node.key}: ${iter(node.children, depth + 1)}`;
        default:
          throw new Error(`Unknown node type: '${node.type}'`);
      }
    });

    return ['{', ...lines, `${getBracketIndent(depth)}}`].join('\n');
  };

  return iter(tree, 1);
};

export default formatStylish;
