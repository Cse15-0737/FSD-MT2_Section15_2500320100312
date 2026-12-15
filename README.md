# E-Commerce Product Management API

This project implements Module 1 (Product Management) of the E-Commerce Product & Order Management REST API assessment.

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
