/**
 * Generate a simple text/JSON invoice for an order
 */
const generateInvoice = (order, items, payment) => {
  const invoice = {
    invoice_no: `INV-${String(order.id).padStart(6, '0')}`,
    date: new Date(order.created_at).toLocaleDateString(),
    customer: order.customer_name,
    served_by: order.user_name,
    items: items.map(item => ({
      product: item.product_name,
      quantity: item.quantity,
      unit_price: item.price,
      subtotal: item.subtotal,
    })),
    total_amount: order.total_amount,
    discount: order.discount,
    final_amount: order.final_amount,
    payment_method: payment?.method || 'N/A',
    payment_status: payment?.status || 'N/A',
  };

  return invoice;
};

module.exports = generateInvoice;
