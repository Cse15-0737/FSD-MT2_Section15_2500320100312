const express = require('express');
const productRoutes = require('./ecommerce/routes/productRoutes');
const cartRoutes = require('./cart/routes/cartRoutes');
const orderRoutes = require('./orders/routes/orderRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
