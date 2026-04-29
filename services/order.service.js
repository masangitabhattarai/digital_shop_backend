const db = require('../config/db');
const Order = require('../models/Order.model');
const OrderItem = require('../models/OrderItem.model');
const Payment = require('../models/Payment.model');
const Product = require('../models/Product.model');
const StockService = require('./stock.service');
const { calculateTotal, calculateSubtotal } = require('../utils/calculateTotal');

const OrderService = {
  /**
   * Create full order with items, stock deduction, and payment
   * Wrapped in a transaction for atomicity
   */
  async createOrder({ user_id, customer_id, items, discount = 0, payment_method }) {
    const conn = await db.getConnection();
    await conn.beginTransaction();

    try {
      // 1. Fetch product prices and validate
      const enrichedItems = [];
      for (const item of items) {
        const product = await Product.findById(item.product_id);
        if (!product) throw new Error(`Product ID ${item.product_id} not found`);

        enrichedItems.push({
          product_id: item.product_id,
          quantity: item.quantity,
          price: product.price,
          subtotal: calculateSubtotal(product.price, item.quantity),
        });
      }

      // 2. Calculate totals
      const { total_amount, final_amount } = calculateTotal(enrichedItems, discount);

      // 3. Create order
      const order_id = await Order.create(
        { user_id, customer_id, total_amount, discount, final_amount },
        conn
      );

      // 4. Create order items
      const orderItems = enrichedItems.map(i => ({ ...i, order_id }));
      await OrderItem.createMany(orderItems, conn);

      // 5. Deduct stock
      await StockService.deductStock(enrichedItems, conn);

      // 6. Create payment record
      await Payment.create({ order_id, method: payment_method, status: 'paid' }, conn);

      await conn.commit();
      return { order_id, total_amount, discount, final_amount };

    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },

  /**
   * Get full order details with items and payment
   */
  async getOrderDetails(order_id) {
    const order = await Order.findById(order_id);
    if (!order) return null;

    const items = await OrderItem.findByOrderId(order_id);
    const payment = await Payment.findByOrderId(order_id);

    return { ...order, items, payment };
  },
};

module.exports = OrderService;
