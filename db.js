const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'db_test',
  password: '123456',
  port: 5432,
});

module.exports = pool;