const mysql = require("mysql2/promise"); // Direct promise import
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Immediate test to see what's wrong
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ MySQL Connected Successfully!");
    connection.release();
  } catch (err) {
    console.error("❌ DB Connection Failed!");
    console.error("Error Code:", err.code);
    console.error("Error Message:", err.message);
  }
})();

module.exports = pool;