require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  ssl: {
    rejectUnauthorized: false,
  },

  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000,
});

(async () => {
  try {
    await pool.query("SELECT NOW()");
    console.log("✅ PostgreSQL connected successfully");
  } catch (err) {
    console.error("========== FULL ERROR ==========");
console.dir(err, { depth: null });
console.error("================================");
    process.exit(1);
  }
})();

module.exports = pool;