const test = require('node:test');
const assert = require('node:assert/strict');
const Product = require('../src/ecommerce/models/Product');

test('requires a product name and category', async () => {
  const product = new Product({ price: 10, stock: 5 });

  await assert.rejects(product.validate(), (error) => {
    assert.ok(error.errors.productName);
    assert.ok(error.errors.category);
    return true;
  });
});

test('rejects a price that is zero or below', async () => {
  for (const price of [0, -1]) {
    const product = new Product({
      productName: 'Notebook',
      category: 'Stationery',
      price,
      stock: 5
    });

    await assert.rejects(product.validate(), (error) => {
      assert.ok(error.errors.price);
      return true;
    });
  }
});

test('rejects negative stock and assigns createdAt by default', async () => {
  const product = new Product({
    productName: 'Notebook',
    category: 'Stationery',
    price: 10,
    stock: -1
  });

  await assert.rejects(product.validate(), (error) => {
    assert.ok(error.errors.stock);
    return true;
  });

  const validProduct = new Product({
    productName: 'Notebook',
    category: 'Stationery',
    price: 10,
    stock: 0
  });
  assert.ok(validProduct.createdAt instanceof Date);
  await validProduct.validate();
});
