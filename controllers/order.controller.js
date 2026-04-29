const OrderService = require('../services/order.service');
const Order = require('../models/Order.model');
const Report = require('../models/Report.model');
const generateInvoice = require('../utils/generateInvoice');

const orderController = {
  // GET /api/orders
  async getAll(req, res) {
    try {
      const orders = await Order.findAll();
      return res.json(orders);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // GET /api/orders/:id
  async getOne(req, res) {
    try {
      const order = await OrderService.getOrderDetails(req.params.id);
      if (!order) return res.status(404).json({ message: 'Order not found.' });
      return res.json(order);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // POST /api/orders
  async create(req, res) {
    try {
      const { customer_id, items, discount, payment_method } = req.body;
      const user_id = req.user.id;

      if (!customer_id || !items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: 'customer_id and items[] are required.' });
      }

      if (!payment_method) {
        return res.status(400).json({ message: 'payment_method is required.' });
      }

      const result = await OrderService.createOrder({
        user_id,
        customer_id,
        items,
        discount: discount || 0,
        payment_method,
      });

      // Auto-update today's report
      await Report.generateToday();

      return res.status(201).json({
        message: 'Order created successfully.',
        ...result,
      });
    } catch (err) {
      return res.status(400).json({ message: err.message });
    }
  },

  // GET /api/orders/:id/invoice
  async getInvoice(req, res) {
    try {
      const orderData = await OrderService.getOrderDetails(req.params.id);
      if (!orderData) return res.status(404).json({ message: 'Order not found.' });

      const { items, payment, ...order } = orderData;
      const invoice = generateInvoice(order, items, payment);

      return res.json(invoice);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // GET /api/orders/reports/today
  async getReport(req, res) {
    try {
      const report = await Report.generateToday();
      return res.json(report);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // GET /api/orders/reports/all
  async getAllReports(req, res) {
    try {
      const reports = await Report.findAll();
      const summary = await Report.getSummary();
      return res.json({ reports, summary });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },
};

module.exports = orderController;
