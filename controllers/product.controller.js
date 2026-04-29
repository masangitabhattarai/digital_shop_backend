const Product = require('../models/Product.model');

const productController = {
  // GET /api/products
  async getAll(req, res) {
    try {
      const products = await Product.findAll();
      return res.json(products);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // GET /api/products/:id
  async getOne(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) return res.status(404).json({ message: 'Product not found.' });
      return res.json(product);
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // POST /api/products
  async create(req, res) {
    try {
      const { name, price, stock, image } = req.body;
      if (!name || price === undefined) {
        return res.status(400).json({ message: 'Name and price are required.' });
      }
      const id = await Product.create({ name, price, stock, image });
      return res.status(201).json({ message: 'Product created successfully.', id });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // PUT /api/products/:id
  async update(req, res) {
    try {
      const { name, price, stock, image } = req.body;
      const affected = await Product.update(req.params.id, { name, price, stock, image });
      if (affected === 0) return res.status(404).json({ message: 'Product not found.' });
      return res.json({ message: 'Product updated successfully.' });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // PATCH /api/products/:id
  async patch(req, res) {
    try {
      const affected = await Product.patch(req.params.id, req.body);
      if (affected === 0) {
        return res.status(404).json({ message: 'Product not found or no changes provided.' });
      }
      return res.json({ message: 'Product partially updated successfully.' });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },

  // DELETE /api/products/:id
  async remove(req, res) {
    try {
      const affected = await Product.delete(req.params.id);
      if (affected === 0) return res.status(404).json({ message: 'Product not found.' });
      return res.json({ message: 'Product deleted successfully.' });
    } catch (err) {
      return res.status(500).json({ message: 'Server error.', error: err.message });
    }
  },
};

module.exports = productController;