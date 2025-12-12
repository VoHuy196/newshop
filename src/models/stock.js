export class Stock {
  constructor(product_id, quantity) {
    this.product_id = product_id;
    this.quantity = quantity;
  }

  addStock(amount) {
    this.quantity += amount;
  }

  reduceStock(amount) {
    if (this.quantity >= amount) {
      this.quantity -= amount;
      return true;
    }
    return false;
  }

  hasEnoughStock(amount) {
    return this.quantity >= amount;
  }

  updateStock(newQuantity) {
    this.quantity = newQuantity;
  }
}

export const DEFAULT_STOCKS = [
  new Stock(1, 10),
  new Stock(2, 50),
  new Stock(3, 20),
  new Stock(4, 15),
  new Stock(5, 8)
];

export function checkStock(stocks, product_id) {
  const stockItem = stocks.find(s => s.product_id === product_id);
  return stockItem ? stockItem.quantity : 0;
}