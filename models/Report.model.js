const db = require('../config/db');

const Report = {
  async createTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS reports (
        id INT AUTO_INCREMENT PRIMARY KEY,
        total_sales DECIMAL(12, 2) NOT NULL,
        total_orders INT NOT NULL,
        report_date DATE NOT NULL UNIQUE
      )
    `;
    await db.query(sql);
  },

  async findAll() {
    const [rows] = await db.query('SELECT * FROM reports ORDER BY report_date DESC');
    return rows;
  },

  async findByDate(date) {
    const [rows] = await db.query('SELECT * FROM reports WHERE report_date = ?', [date]);
    return rows[0];
  },

  async generateToday() {
    const today = new Date().toISOString().split('T')[0];
    const [summary] = await db.query(`
      SELECT
        COALESCE(SUM(o.final_amount), 0) AS total_sales,
        COUNT(o.id) AS total_orders
      FROM orders o
      WHERE DATE(o.created_at) = ?
    `, [today]);

    const { total_sales, total_orders } = summary[0];

    await db.query(`
      INSERT INTO reports (total_sales, total_orders, report_date)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE total_sales = VALUES(total_sales), total_orders = VALUES(total_orders)
    `, [total_sales, total_orders, today]);

    return { total_sales, total_orders, report_date: today };
  },

  async getSummary() {
    const [rows] = await db.query(`
      SELECT
        SUM(total_sales) AS grand_total_sales,
        SUM(total_orders) AS grand_total_orders,
        COUNT(*) AS total_days
      FROM reports
    `);
    return rows[0];
  },
};

module.exports = Report;
