function stableStringify(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }

  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }

  const sortedKeys = Object.keys(value).sort();

  const serializedProperties = sortedKeys.map((key) => {
    return `${JSON.stringify(key)}:${stableStringify(value[key])}`;
  });

  return `{${serializedProperties.join(",")}}`;
}

export default stableStringify;