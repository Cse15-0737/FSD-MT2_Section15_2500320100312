const Product = require('../models/Product');
const { badRequest } = require('../../middleware/validation');

function getProductInput(body) {
  const fields = {
    productName: 'string',
    category: 'string',
    price: 'number',
    stock: 'number',
    description: 'string'
  };
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw badRequest('Request body must be a JSON object');
  }

  for (const [field, value] of Object.entries(body)) {
    if (!fields[field]) throw badRequest(`Unsupported product field: ${field}`);
    if (typeof value !== fields[field]) throw badRequest(`${field} must be a ${fields[field]}`);
    if (fields[field] === 'number' && !Number.isFinite(value)) {
      throw badRequest(`${field} must be a number`);
    }
  }
  return body;
}

async function addProduct(req, res) {
  const product = await Product.create(getProductInput(req.body));
  res.status(201).json(product);
}

async function getProducts(req, res) {
  res.status(200).json(await Product.find());
}

async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  return res.status(200).json(product);
}

async function updateProduct(req, res) {
  const updates = getProductInput(req.body);
  if (Object.keys(updates).length === 0) throw badRequest('Provide at least one product field');

  const product = await Product.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  return res.status(200).json(product);
}

async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  return res.status(200).json({ message: 'Product deleted successfully', product });
}

module.exports = { addProduct, getProducts, getProduct, updateProduct, deleteProduct };
