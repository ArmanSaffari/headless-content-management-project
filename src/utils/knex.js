const knexLib = require('knex');

// Load environment variables (Strapi already does this)
const knex = knexLib({
  client: process.env.DATABASE_CLIENT==='postgres' ? 'postgres' : 'mysql2',
  connection: {
    host: process.env.DATABASE_HOST,
    port: process.env.DATABASE_PORT,
    user: process.env.DATABASE_USERNAME,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  },
  pool: { min: 0, max: 10 }
});

module.exports = knex;
