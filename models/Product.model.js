const db = require('../config/db');

const Product = {
  async createTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        stock INT DEFAULT 0,
        image VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await db.query(sql);
  },

  async findAll() {
    const [rows] = await db.query('SELECT * FROM products');
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  },

  async create({ name, price, stock = 0, image = null }) {
    const [result] = await db.query(
      'INSERT INTO products (name, price, stock, image) VALUES (?, ?, ?, ?)',
      [name, price, stock, image]
    );
    return result.insertId;
  },

  async update(id, { name, price, stock, image }) {
    const [result] = await db.query(
      'UPDATE products SET name = ?, price = ?, stock = ?, image = ? WHERE id = ?',
      [name, price, stock, image, id]
    );
    return result.affectedRows;
  },

  async patch(id, updates) {
    const keys = Object.keys(updates);
    if (keys.length === 0) return 0;
    const values = Object.values(updates);
    const setClause = keys.map(key => `${key} = ?`).join(', ');
    const sql = `UPDATE products SET ${setClause} WHERE id = ?`;
    const [result] = await db.query(sql, [...values, id]);
    return result.affectedRows;
  },

  async delete(id) {
    const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);
    return result.affectedRows;
  },

  async updateStock(id, quantity, conn = db) {
    const [result] = await conn.query(
      'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
      [quantity, id, quantity]
    );
    return result.affectedRows;
  }
};

module.exports = Product;