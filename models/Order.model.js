const db = require('../config/db');

const Order = {
  async createTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        customer_id INT NOT NULL,
        total_amount DECIMAL(10, 2) NOT NULL,
        discount DECIMAL(10, 2) DEFAULT 0,
        final_amount DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (customer_id) REFERENCES customers(id)
      )
    `;
    await db.query(sql);
  },

  async findAll() {
    const [rows] = await db.query(`
      SELECT o.*, u.name AS user_name, c.name AS customer_name
      FROM orders o
      JOIN users u ON o.user_id = u.id
      JOIN customers c ON o.customer_id = c.id
      ORDER BY o.created_at DESC
    `);
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query(`
      SELECT o.*, u.name AS user_name, c.name AS customer_name
      FROM orders o
      JOIN users u ON o.user_id = u.id
      JOIN customers c ON o.customer_id = c.id
      WHERE o.id = ?
    `, [id]);
    return rows[0];
  },

  async create({ user_id, customer_id, total_amount, discount, final_amount }, conn = db) {
    const [result] = await conn.query(
      'INSERT INTO orders (user_id, customer_id, total_amount, discount, final_amount) VALUES (?, ?, ?, ?, ?)',
      [user_id, customer_id, total_amount, discount, final_amount]
    );
    return result.insertId;
  },
};

module.exports = Order;
