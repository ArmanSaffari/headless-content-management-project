const Ajv = require('../../../../utils/validation/ajvInstance');

/**
 * Validates data using an AJV-compatible JSON Schema.
 * @param {any} data - The data to validate (e.g., ctx.request.body).
 * @param {object} jsonSchema - A valid JSON Schema.
 * @returns {{ success: true, data: any } | { success: false, errors: any }}
 */
function validateAjv(data, jsonSchema) {
  const ajv = new Ajv({ allErrors: true, strict: false });
  const validate = ajv.compile(jsonSchema);
  const isValid = validate(data);

  if (isValid) {
    return { success: true, data };
  } else {
    return {
      success: false,
      errors: validate.errors,
    };
  }
}

module.exports = validateAjv;
