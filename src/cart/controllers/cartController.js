const Cart = require('../models/Cart');
const Product = require('../../ecommerce/models/Product');
const { badRequest, checkQuantity } = require('../../middleware/validation');

async function addCartItem(req, res) {
  const { userName, productId, quantity } = req.body || {};
  if (typeof userName !== 'string' || !userName.trim()) throw badRequest('User name is required');
  if (typeof productId !== 'string') throw badRequest('Product ID must be a string');
  checkQuantity(quantity);

  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  if (quantity > product.stock) {
    return res.status(400).json({ message: 'Quantity exceeds available stock' });
  }

  const cartItem = await Cart.create({ userName, productId, quantity });
  return res.status(201).json(cartItem);
}

async function getCart(req, res) {
  const items = await Cart.find({ userName: req.params.userName }).populate('productId');
  res.status(200).json(items);
}

async function updateCartItem(req, res) {
  const { quantity } = req.body || {};
  checkQuantity(quantity);

  const item = await Cart.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Cart item not found' });

  const product = await Product.findById(item.productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  if (quantity > product.stock) {
    return res.status(400).json({ message: 'Quantity exceeds available stock' });
  }

  item.quantity = quantity;
  await item.save();
  return res.status(200).json(item);
}

async function deleteCartItem(req, res) {
  const item = await Cart.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Cart item not found' });
  return res.status(200).json({ message: 'Cart item removed', item });
}

module.exports = { addCartItem, getCart, updateCartItem, deleteCartItem };
