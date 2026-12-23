import isObject from 'lodash/isObject.js';

const formatValue = (value) => {
  if (isObject(value) && value !== null) {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return String(value);
};

const renderPlain = (tree) => {
  const iter = (nodes, ancestry) => nodes.flatMap((node) => {
    const propertyPath = [...ancestry, node.key].join('.');

    switch (node.type) {
      case 'nested':
        return iter(node.children, [...ancestry, node.key]);
      case 'added':
        return `Property '${propertyPath}' was added with value: ${formatValue(node.value)}`;
      case 'deleted':
        return `Property '${propertyPath}' was removed`;
      case 'changed':
        return `Property '${propertyPath}' was updated. From ${formatValue(node.value1)} to ${formatValue(node.value2)}`;
      case 'unchanged':
        return [];
      default:
        throw new Error(`Unknown node type: '${node.type}'`);
    }
  });

  return iter(tree, []).join('\n');
};

export default renderPlain;
