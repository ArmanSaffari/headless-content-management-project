const dayjs = require('dayjs');
const utc = require('dayjs/plugin/utc');

dayjs.extend(utc);

async function normalizeToDateOnly(input) {
  const date = dayjs.utc(input);

  if (!date.isValid()) {
    throw new Error('Invalid date input');
  }

  return date.format('YYYY-MM-DD');
}

module.exports = normalizeToDateOnly;