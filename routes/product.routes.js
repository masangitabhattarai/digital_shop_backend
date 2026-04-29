const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');
const { validateRequest, schemas } = require('../middleware/validate.middleware');

router.use(authMiddleware);

router.get('/', productController.getAll);

router.post(
  '/',
  roleMiddleware('admin'),
  upload.single('image'),
  (req, res, next) => {
    if (req.file) {
      req.body.image = `/uploads/${req.file.filename}`;
    }
    next();
  },
  validateRequest(schemas.product), // Joi validation logic
  productController.create
);

// GET /api/products/:id (Get single product details)
router.get('/:id', productController.getOne);

// PUT /api/products/:id (Full Update - Admin Only)
router.put('/:id', roleMiddleware('admin'), productController.update);

// PATCH /api/products/:id (Partial Update - Admin Only)
router.patch('/:id', roleMiddleware('admin'), productController.patch);

// DELETE /api/products/:id (Admin Only)
router.delete('/:id', roleMiddleware('admin'), productController.remove);

module.exports = router;