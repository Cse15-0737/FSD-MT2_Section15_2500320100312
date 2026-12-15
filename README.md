# E-Commerce Product Management API

This project implements Module 1 (Product Management) and Module 2 (Shopping Cart Management) of the E-Commerce Product & Order Management REST API assessment.

## Source folders

- Each feature has separate `models/`, `controllers/`, and `routes/` folders.
- `src/ecommerce/` contains product management.
- `src/cart/` contains shopping cart management.
- `src/orders/` contains order management.

## Requirements

- Node.js 20.19.0 or newer and MongoDB
- MongoDB running locally, or a MongoDB connection string

## Setup

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Set `MONGODB_URI` in `.env` to the MongoDB connection string to use. The API listens on port `3000` by default; set `PORT` to change it.

## Product fields

| Field | Type | Rules |
|---|---|---|
| `productName` | String | Required |
| `category` | String | Required |
| `price` | Number | Required; greater than zero |
| `stock` | Number | Required; zero or greater |
| `description` | String | Optional; defaults to an empty string |
| `createdAt` | Date | Generated automatically when the product is created |

The stock rule is partly obscured in the supplied image. This implementation assumes `stock` is required and must be a non-negative number.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/products` | Add a product |
| `GET` | `/api/products` | Retrieve all products |
| `GET` | `/api/products/:id` | Retrieve a product by ID |
| `PUT` | `/api/products/:id` | Update a product |
| `DELETE` | `/api/products/:id` | Delete a product |

Send and receive JSON. For example, create a product with:

```json
{
  "productName": "Notebook",
  "category": "Stationery",
  "price": 4.5,
  "stock": 25,
  "description": "A ruled notebook"
}
```

Successful creation returns `201`; successful reads, updates, and deletes return `200`. Invalid input returns `400`, missing products or routes return `404`, and unexpected server errors return `500`.

Run the model validation tests with `npm test`.

## Shopping cart

Cart items store a user name, a reference to a product, a quantity, and an automatically generated `addedAt` date. Adding or changing an item checks that the product exists and that the requested quantity is available in stock.

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/cart` | Add a product to a user's cart |
| `GET` | `/api/cart/:userName` | Retrieve a user's cart items, including product details |
| `PUT` | `/api/cart/:id` | Change a cart item's quantity |
| `DELETE` | `/api/cart/:id` | Remove a cart item |

Example request to add a cart item:

```json
{
  "userName": "alex",
  "productId": "PRODUCT_OBJECT_ID",
  "quantity": 2
}
```

## Orders

Orders store a username, product references with quantities and price snapshots, a calculated total, status, and order date. Product prices and stock are read from MongoDB; client-supplied prices and totals are not used. Stock is reduced after an order is saved.

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/orders` | Place an order |
| `GET` | `/api/orders` | Retrieve all orders |
| `GET` | `/api/orders/:id` | Retrieve an order by ID |
| `PUT` | `/api/orders/:id/status` | Change status to `Shipped` or `Delivered` |

Example request:

```json
{
  "userName": "alex",
  "products": [
    { "productId": "PRODUCT_OBJECT_ID", "quantity": 2 }
  ]
}
```

The order starts with status `Placed`. Run automated checks with `npm test`. To try the order requests in Postman, import `postman/Ecommerce-Orders.postman_collection.json`, start the API and MongoDB, then run the collection requests in order.
