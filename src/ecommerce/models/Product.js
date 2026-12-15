const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: { type: String, required: [true, 'Product name is required'], trim: true },
  category: { type: String, required: [true, 'Category is required'], trim: true },
  price: {
    type: Number,
    required: true,
    validate: { validator: (value) => value > 0, message: 'Price must be greater than zero' }
  },
  stock: { type: Number, required: true, min: 0 },
  description: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now, immutable: true }
});

module.exports = mongoose.model('Product', productSchema);
