const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customer.controller');
const authMiddleware = require('../middleware/auth.middleware');

// All customer routes require login
router.use(authMiddleware);

// GET /api/customers
router.get('/', customerController.getAll);

// GET /api/customers/:id
router.get('/:id', customerController.getOne);

// POST /api/customers
router.post('/', customerController.create);

// PUT /api/customers/:id
router.put('/:id', customerController.update);
//PATCH /api/customers/:id
router.patch('/:id', customerController.patch);

// DELETE /api/customers/:id
router.delete('/:id', customerController.remove);

module.exports = router;
