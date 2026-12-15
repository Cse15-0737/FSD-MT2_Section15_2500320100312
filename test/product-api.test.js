const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('rejects product fields with the wrong JSON types', async () => {
  const response = await fetch(`${baseUrl}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      productName: 'Notebook',
      category: 'Stationery',
      price: '4.5',
      stock: 25
    })
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { message: 'price must be a number' });
});

test('returns a validation error when required product fields are missing', async () => {
  const response = await fetch(`${baseUrl}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.match(body.message, /Product name is required/);
  assert.match(body.message, /Category is required/);
});

test('rejects a cart quantity that is not greater than zero', async () => {
  const response = await fetch(`${baseUrl}/api/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userName: 'alex', productId: '123', quantity: 0 })
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    message: 'Quantity must be a number greater than zero'
  });
});

test('rejects an order without products', async () => {
  const response = await fetch(`${baseUrl}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userName: 'alex', products: [] })
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    message: 'Order must contain at least one product'
  });
});

test('rejects unsupported order status values', async () => {
  const response = await fetch(`${baseUrl}/api/orders/invalid-id/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderStatus: 'Cancelled' })
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    message: 'Order status must be Shipped or Delivered'
  });
});

test('returns 404 for an unknown route', async () => {
  const response = await fetch(`${baseUrl}/unknown`);

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { message: 'Route not found: GET /unknown' });
});
