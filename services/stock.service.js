const Product = require('../models/Product.model');

const StockService = {
  /**
   * Validate and reserve stock for all items
   * Must be called inside a DB transaction
   * @param {Array} items - [{ product_id, quantity }]
   * @param {Object} conn - DB connection (from transaction)
   */
  async deductStock(items, conn) {
    for (const item of items) {
      const affected = await Product.updateStock(item.product_id, item.quantity, conn);
      if (affected === 0) {
        throw new Error(`Insufficient stock for product ID: ${item.product_id}`);
      }
    }
  },

  /**
   * Check stock availability without deducting
   */
  async checkAvailability(items) {
    const results = [];
    for (const item of items) {
      const product = await Product.findById(item.product_id);
      if (!product) {
        results.push({ product_id: item.product_id, available: false, reason: 'Product not found' });
      } else if (product.stock < item.quantity) {
        results.push({ product_id: item.product_id, available: false, reason: `Only ${product.stock} left in stock` });
      } else {
        results.push({ product_id: item.product_id, available: true });
      }
    }
    return results;
  },
};

module.exports = StockService;
