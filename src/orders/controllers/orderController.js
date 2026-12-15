const Order = require('../models/Order');
const Product = require('../../ecommerce/models/Product');
const { badRequest, checkQuantity } = require('../../middleware/validation');

async function placeOrder(req, res) {
  const { userName, products } = req.body || {};
  if (typeof userName !== 'string' || !userName.trim()) {
    throw badRequest('User name is required');
  }
  if (!Array.isArray(products) || products.length === 0) {
    throw badRequest('Order must contain at least one product');
  }

  const items = [];
  for (const item of products) {
    if (
      !item ||
      typeof item.productId !== 'string'
    ) {
      throw badRequest('Each product needs a productId and a quantity greater than zero');
    }
    checkQuantity(item.quantity, 'Each product needs a productId and a quantity greater than zero');

    const existing = items.find((product) => product.productId === item.productId);
    if (existing) existing.quantity += item.quantity;
    else items.push({ productId: item.productId, quantity: item.quantity });
  }

  const orderProducts = [];
  let totalAmount = 0;
  for (const item of items) {
    const product = await Product.findById(item.productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (item.quantity > product.stock) {
      return res.status(400).json({ message: `Not enough stock for ${product.productName}` });
    }

    orderProducts.push({
      productId: product._id,
      quantity: item.quantity,
      price: product.price
    });
    totalAmount += product.price * item.quantity;
  }

  const order = await Order.create({ userName, products: orderProducts, totalAmount });

  for (const item of orderProducts) {
    await Product.updateOne(
      { _id: item.productId },
      { $inc: { stock: -item.quantity } }
    );
  }

  return res.status(201).json(order);
}

async function getOrders(req, res) {
  const orders = await Order.find().populate('products.productId');
  res.status(200).json(orders);
}

async function getOrder(req, res) {
  const order = await Order.findById(req.params.id).populate('products.productId');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  return res.status(200).json(order);
}

async function updateOrderStatus(req, res) {
  const { orderStatus } = req.body || {};
  if (!['Shipped', 'Delivered'].includes(orderStatus)) {
    throw badRequest('Order status must be Shipped or Delivered');
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus },
    { new: true, runValidators: true }
  );
  if (!order) return res.status(404).json({ message: 'Order not found' });
  return res.status(200).json(order);
}

module.exports = { placeOrder, getOrders, getOrder, updateOrderStatus };
