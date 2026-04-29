const Customer = require('../models/Customer.model');

const customerController = {
  // GET /api/customers
  async getAll(req, res) {
    try {
      const customers = await Customer.findAll();
      return res.json(customers);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // GET /api/customers/:id
  async getOne(req, res) {
    try {
      const customer = await Customer.findById(req.params.id);
      if (!customer) return res.status(404).json({ message: 'Customer not found.' });
      return res.json(customer);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // POST /api/customers
  async create(req, res) {
    try {
      const { name, phone } = req.body;
      if (!name) return res.status(400).json({ message: 'Customer name is required.' });

      const id = await Customer.create({ name, phone });
      return res.status(201).json({ message: 'Customer created successfully.', id });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // PUT /api/customers/:id
  async update(req, res) {
    try {
      const { name, phone } = req.body;
      const affected = await Customer.update(req.params.id, { name, phone });
      if (affected === 0) return res.status(404).json({ message: 'Customer not found.' });
      return res.json({ message: 'Customer updated successfully.' });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },
  //Patch /api/customers/:id
async patch(req, res) {
  try {
    const affected = await Customer.patch(req.params.id, req.body);
    if (affected === 0) {
      return res.status(404).json({ message: 'Customer not found or no changes made.' });
    }
    return res.json({ message: 'Customer partially updated successfully.' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error.', error: err.message });
  }
},

  // DELETE /api/customers/:id
  async remove(req, res) {
    try {
      const affected = await Customer.delete(req.params.id);
      if (affected === 0) return res.status(404).json({ message: 'Customer not found.' });
      return res.json({ message: 'Customer deleted successfully.' });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },
};

module.exports = customerController;
