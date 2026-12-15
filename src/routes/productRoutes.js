const express = require('express');
const Product = require('../models/Product');

const router = express.Router();
const writableFields = ['productName', 'category', 'price', 'stock', 'description'];

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function getProductInput(body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    const error = new Error('Request body must be a JSON object');
    error.status = 400;
    throw error;
  }

  const unexpectedFields = Object.keys(body).filter((field) => !writableFields.includes(field));
  if (unexpectedFields.length > 0) {
    const error = new Error(`Unsupported product field: ${unexpectedFields[0]}`);
    error.status = 400;
    throw error;
  }

  for (const [field, value] of Object.entries(body)) {
    const expectedType = ['price', 'stock'].includes(field) ? 'number' : 'string';
    if (typeof value !== expectedType || (expectedType === 'number' && !Number.isFinite(value))) {
      const error = new Error(`${field} must be a ${expectedType}`);
      error.status = 400;
      throw error;
    }
  }

  return Object.fromEntries(
    writableFields
      .filter((field) => Object.prototype.hasOwnProperty.call(body, field))
      .map((field) => [field, body[field]])
  );
}

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const product = await Product.create(getProductInput(req.body));
    res.status(201).json(product);
  })
);

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const products = await Product.find();
    res.status(200).json(products);
  })
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json(product);
  })
);

router.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const updates = getProductInput(req.body);
    if (Object.keys(updates).length === 0) {
      const error = new Error('At least one product field must be provided');
      error.status = 400;
      throw error;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json(product);
  })
);

router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json({ message: 'Product deleted successfully', product });
  })
);

module.exports = router;
