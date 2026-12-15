import _ from 'lodash';

const stringify = (value) => {
  if (_.isPlainObject(value)) {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return `${value}`;
};

const formatPlain = (tree) => {
  const iter = (nodes, ancestry) => {
    const lines = nodes.flatMap((node) => {
      const propertyPath = ancestry ? `${ancestry}.${node.key}` : node.key;

      switch (node.type) {
        case 'added':
          return `Property '${propertyPath}' was added with value: ${stringify(node.value)}`;
        case 'deleted':
          return `Property '${propertyPath}' was removed`;
        case 'changed':
          return `Property '${propertyPath}' was updated. From ${stringify(node.value1)} to ${stringify(node.value2)}`;
        case 'nested':
          return iter(node.children, propertyPath);
        case 'unchanged':
          return [];
        default:
          throw new Error(`Unknown node type: '${node.type}'`);
      }
    });

    return lines.join('\n');
  };

  return iter(tree, '');
};

export default formatPlain;
