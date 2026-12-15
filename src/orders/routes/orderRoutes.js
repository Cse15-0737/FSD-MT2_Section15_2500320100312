const express = require('express');
const asyncHandler = require('../../middleware/asyncHandler');
const controller = require('../controllers/orderController');

const router = express.Router();

router.post('/', asyncHandler(controller.placeOrder));
router.get('/', asyncHandler(controller.getOrders));
router.get('/:id', asyncHandler(controller.getOrder));
router.put('/:id/status', asyncHandler(controller.updateOrderStatus));

module.exports = router;
