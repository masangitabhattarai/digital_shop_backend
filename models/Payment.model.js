const db = require('../config/db');

const Payment = {
  async createTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL UNIQUE,
        method VARCHAR(100) NOT NULL,
        status VARCHAR(50) DEFAULT 'pending',
        paid_at TIMESTAMP NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id)
      )
    `;
    await db.query(sql);
  },

  async findByOrderId(order_id) {
    const [rows] = await db.query('SELECT * FROM payments WHERE order_id = ?', [order_id]);
    return rows[0];
  },

  async create({ order_id, method, status = 'paid' }, conn = db) {
    const [result] = await conn.query(
      'INSERT INTO payments (order_id, method, status, paid_at) VALUES (?, ?, ?, NOW())',
      [order_id, method, status]
    );
    return result.insertId;
  },

  async updateStatus(order_id, status) {
    const [result] = await db.query(
      'UPDATE payments SET status = ?, paid_at = NOW() WHERE order_id = ?',
      [status, order_id]
    );
    return result.affectedRows;
  },
};

module.exports = Payment;
