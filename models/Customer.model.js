const db = require('../config/db');

const Customer = {
  async createTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS customers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await db.query(sql);
  },

  async findAll() {
    const [rows] = await db.query('SELECT * FROM customers ORDER BY created_at DESC');
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query('SELECT * FROM customers WHERE id = ?', [id]);
    return rows[0];
  },

  async create({ name, phone }) {
    const [result] = await db.query(
      'INSERT INTO customers (name, phone) VALUES (?, ?)',
      [name, phone]
    );
    return result.insertId;
  },

  async update(id, { name, phone }) {
    const [result] = await db.query(
      'UPDATE customers SET name = ?, phone = ? WHERE id = ?',
      [name, phone, id]
    );
    return result.affectedRows;
  },

  async patch(id, updates) {
      const keys = Object.keys(updates);
      if (keys.length === 0) return 0;

      const values = Object.values(updates);
      const setClause = keys.map(key => `${key} = ?`).join(', ');

      const sql = `UPDATE customers SET ${setClause} WHERE id = ?`;
      const [result] = await db.query(sql, [...values, id]);
      return result.affectedRows;
    },

  async delete(id) {
    const [result] = await db.query('DELETE FROM customers WHERE id = ?', [id]);
    return result.affectedRows;
  },
};

module.exports = Customer;
