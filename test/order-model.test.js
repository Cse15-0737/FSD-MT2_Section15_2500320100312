const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const Order = require('../src/orders/models/Order');

test('sets the default order status and date', async () => {
  const order = new Order({
    userName: 'alex',
    products: [{
      productId: new mongoose.Types.ObjectId(),
      quantity: 2,
      price: 5
    }],
    totalAmount: 10
  });

  assert.equal(order.orderStatus, 'Placed');
  assert.ok(order.orderDate instanceof Date);
  assert.equal(Order.schema.path('products.productId').options.ref, 'Product');
  await order.validate();
});
