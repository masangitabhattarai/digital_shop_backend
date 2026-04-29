const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');

// All order routes require login
router.use(authMiddleware);

// GET /api/orders/reports/today  - admin only (must be before /:id)
router.get('/reports/today', roleMiddleware('admin'), orderController.getReport);

// GET /api/orders/reports/all    - admin only
router.get('/reports/all', roleMiddleware('admin'), orderController.getAllReports);

// GET /api/orders               - all roles
router.get('/', orderController.getAll);

// GET /api/orders/:id           - all roles
router.get('/:id', orderController.getOne);

// GET /api/orders/:id/invoice   - all roles
router.get('/:id/invoice', orderController.getInvoice);

// POST /api/orders              - all roles (staff can create orders)
router.post('/', orderController.create);

module.exports = router;
