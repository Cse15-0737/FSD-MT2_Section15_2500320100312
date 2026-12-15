const express = require('express');
const asyncHandler = require('../../middleware/asyncHandler');
const controller = require('../controllers/cartController');

const router = express.Router();

router.post('/', asyncHandler(controller.addCartItem));
router.get('/:userName', asyncHandler(controller.getCart));
router.put('/:id', asyncHandler(controller.updateCartItem));
router.delete('/:id', asyncHandler(controller.deleteCartItem));

module.exports = router;
