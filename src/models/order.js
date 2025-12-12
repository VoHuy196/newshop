export class Order {
  constructor(order_id, sale_date, items, tax = 0.1, discount = 0) {
    this.order_id = order_id;
    this.sale_date = sale_date;
    this.items = items;
    this.tax = tax;
    this.discount = discount;
    this.status = 'pending';
    this.calculateTotal();
  }

  calculateTotal() {
    this.subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    this.total = this.subtotal + (this.subtotal * this.tax) - this.discount;
  }

 
  toPlainObject() {
    return {
      order_id: this.order_id,
      sale_date: this.sale_date,
      items: this.items,
      tax: this.tax,
      discount: this.discount,
      status: this.status,
      subtotal: this.subtotal,
      total: this.total,
    };
  }
}

// Factory function để tạo order từ plain object
export function createOrder(order_id, sale_date, items, tax = 0.1, discount = 0) {
  const order = new Order(order_id, sale_date, items, tax, discount);
  return order.toPlainObject();
}

export const DEFAULT_ORDERS = [
  new Order(
    1,
    "2025-09-13",
    [
      { product_id: 1, price: 1500, quantity: 1 },
      { product_id: 3, price: 45, quantity: 2 }
    ],
    0.1,
    50
  )
];