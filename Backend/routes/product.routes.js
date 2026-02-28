const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const upload = require('../middleware/upload'); // Multer

// Create product with image upload
router.post('/', upload.single('image'), productController.createProduct);

// Get all products
router.get('/', productController.getAllProducts);

// Get product by ID
router.get('/:id', productController.getProductById);

// Update product by ID (optional: image upload supported)
router.put('/:id', upload.single('image'), productController.updateProductById);

// Delete product by ID
router.delete('/:id', productController.deleteProductById);

// Get products by category
router.get('/category/:categoryId', productController.getProductsByCategory);

module.exports = router;
