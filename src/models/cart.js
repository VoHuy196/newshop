export class Cart {
  constructor(sale_date = new Date().toISOString().split('T')[0]) {
    this.sale_date = sale_date;
    this.amount = 0;
    this.items = [];
  }

  addItem(product_id, price, quantity) {
    const existingItem = this.items.find(item => item.product_id === product_id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({ product_id, price, quantity });
    }
    this.calculateAmount();
  }

  removeItem(product_id) {
    this.items = this.items.filter(item => item.product_id !== product_id);
    this.calculateAmount();
  }

  calculateAmount() {
    this.amount = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
}