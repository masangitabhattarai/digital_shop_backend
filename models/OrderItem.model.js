const db = require('../config/db');

const OrderItem = {
  async createTable() {
    const sql = `
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        subtotal DECIMAL(10, 2) NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id)
      )
    `;
    await db.query(sql);
  },

  async findByOrderId(order_id) {
    const [rows] = await db.query(`
      SELECT oi.*, p.name AS product_name, p.image
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `, [order_id]);
    return rows;
  },

  async createMany(items, conn = db) {
    // items = [{ order_id, product_id, quantity, price, subtotal }]
    const values = items.map(i => [i.order_id, i.product_id, i.quantity, i.price, i.subtotal]);
    const [result] = await conn.query(
      'INSERT INTO order_items (order_id, product_id, quantity, price, subtotal) VALUES ?',
      [values]
    );
    return result.affectedRows;
  },
};

module.exports = OrderItem;
