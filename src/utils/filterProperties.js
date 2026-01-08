const filterProperties = async (sourceObj, excludedKeys = []) => {
  function deepCopy(obj) {
    if (Array.isArray(obj)) {
      return obj.map(deepCopy);
    } else if (obj !== null && typeof obj === "object") {
      return Object.entries(obj).reduce((acc, [key, value]) => {
        // Handle 'file' before filtering
        if (
          (key === "file" || key === "cover") &&
          value &&
          typeof value === "object" &&
          "id" in value
        ) {
          acc[key] = value.id;
          return acc;
        }

        // Handle 'files' before filtering
        if ((key === "files" || key === "covers") && Array.isArray(value)) {
          acc[key] = value.map((item) =>
            item && typeof item === "object" && "id" in item ? item.id : item
          );
          return acc;
        }

        // Now filter out excluded keys
        if (excludedKeys.includes(key)) {
          return acc;
        }

        acc[key] = deepCopy(value);
        return acc;
      }, {});
    }

    // Primitive value
    return obj;
  }

  return deepCopy(sourceObj);
};

module.exports = filterProperties;
