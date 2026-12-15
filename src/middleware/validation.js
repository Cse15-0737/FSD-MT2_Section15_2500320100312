function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function checkQuantity(quantity, message = 'Quantity must be a number greater than zero') {
  if (typeof quantity !== 'number' || !Number.isFinite(quantity) || quantity <= 0) {
    throw badRequest(message);
  }
}

module.exports = { badRequest, checkQuantity };
