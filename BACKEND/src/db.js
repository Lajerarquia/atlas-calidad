const { Pool } = require("pg");
require("dotenv").config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString || !connectionString.trim()) {
  throw new Error("DATABASE_URL es obligatoria para conectar con PostgreSQL.");
}

const pool = new Pool({ connectionString });

module.exports = { pool };
