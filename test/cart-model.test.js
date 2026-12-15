const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const Cart = require('../src/cart/models/Cart');

test('requires a username, product, and positive quantity', async () => {
  const cartItem = new Cart({ quantity: 0 });

  await assert.rejects(cartItem.validate(), (error) => {
    assert.ok(error.errors.userName);
    assert.ok(error.errors.productId);
    assert.ok(error.errors.quantity);
    return true;
  });
});

test('stores a product reference and creates addedAt automatically', () => {
  assert.equal(Cart.schema.path('productId').options.ref, 'Product');

  const cartItem = new Cart({
    userName: 'alex',
    productId: new mongoose.Types.ObjectId(),
    quantity: 1
  });
  assert.ok(cartItem.addedAt instanceof Date);
});
