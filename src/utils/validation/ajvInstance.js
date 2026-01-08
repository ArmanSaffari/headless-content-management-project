// path: src/utils/createAjvInstance.js or .ts
const Ajv = require('ajv');

/**
 * Creates and returns a configured Ajv instance with custom formats.
 */
function ajvInstance() {
  const ajv = new Ajv({ allErrors: true });

  // Add a strict email format
  ajv.addFormat('strict-email', {
    type: 'string',
    validate: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  });

  return ajv;
}

module.exports = ajvInstance;
