export class Product {
  constructor(product_id, product_code, name, price) {
    this.product_id = product_id;
    this.product_code = product_code;
    this.name = name;
    this.price = price;
  }

  displayInfo() {
    return `${this.product_code} - ${this.name}: $${this.price}`;
  }

  updatePrice(newPrice) {
    this.price = newPrice;
  }
}

export const DEFAULT_PRODUCTS = [
  new Product(1, "001", "Laptop", 1500),
  new Product(2, "002", "Mouse", 25),
  new Product(3, "003", "Keyboard", 45),
  new Product(4, "004", "Headphone", 75),
  new Product(5, "005", "Monitor", 200)
];