/**
 * Calculate order totals
 * @param {Array} items - [{ price, quantity }]
 * @param {Number} discount - discount amount (not percentage)
 * @returns {{ total_amount, discount, final_amount }}
 */
const calculateTotal = (items, discount = 0) => {
  const total_amount = items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const final_amount = Math.max(0, total_amount - discount);

  return {
    total_amount: parseFloat(total_amount.toFixed(2)),
    discount: parseFloat(discount.toFixed(2)),
    final_amount: parseFloat(final_amount.toFixed(2)),
  };
};

/**
 * Calculate subtotal for a single item
 */
const calculateSubtotal = (price, quantity) => {
  return parseFloat((price * quantity).toFixed(2));
};

module.exports = { calculateTotal, calculateSubtotal };
