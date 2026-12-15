const express = require('express');
const asyncHandler = require('../../middleware/asyncHandler');
const controller = require('../controllers/productController');

const router = express.Router();

router.post('/', asyncHandler(controller.addProduct));
router.get('/', asyncHandler(controller.getProducts));
router.get('/:id', asyncHandler(controller.getProduct));
router.put('/:id', asyncHandler(controller.updateProduct));
router.delete('/:id', asyncHandler(controller.deleteProduct));

module.exports = router;
