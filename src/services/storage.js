import { DEFAULT_PRODUCTS } from '../models/product';
import { DEFAULT_STOCKS } from '../models/stock';
import { DEFAULT_ORDERS } from '../models/order';

export function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function loadData(key) {
  const d = localStorage.getItem(key);
  return d ? JSON.parse(d) : null;
}

/* Products */
export function getProducts() {
  const p = loadData('products');
  return p || DEFAULT_PRODUCTS.slice();
}

export function saveProducts(products) {
  saveData('products', products);
  return products;
}


export function addProduct(product) {
  const products = getProducts();
  const nextId = products.length ? Math.max(...products.map(p => p.product_id)) + 1 : 1;
  const newProduct = { product_id: nextId, product_code: product.product_code || '', name: product.name, price: product.price };
  products.push(newProduct);
  saveProducts(products);

  
  const stocks = getStocks();
  const initialQty = typeof product.stock === 'number' ? product.stock : 0;
  stocks.push({ product_id: nextId, quantity: initialQty });
  saveStocks(stocks);

  return newProduct;
}


export function updateProduct(product_id, updates) {
  const products = getProducts();
  const idx = products.findIndex(p => p.product_id === product_id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...updates };
  saveProducts(products);

  if (updates && typeof updates.stock === 'number') {
    const stocks = getStocks();
    const sIdx = stocks.findIndex(s => s.product_id === product_id);
    if (sIdx !== -1) {
      stocks[sIdx] = { ...stocks[sIdx], quantity: updates.stock };
    } else {
      stocks.push({ product_id, quantity: updates.stock });
    }
    saveStocks(stocks);
  }

  return products[idx];
}


export function deleteProduct(product_id) {
  const products = getProducts();
  const filtered = products.filter(p => p.product_id !== product_id);
  saveProducts(filtered);

  const stocks = getStocks().filter(s => s.product_id !== product_id);
  saveStocks(stocks);

  return filtered;
}

/* Stocks */
export function getStocks() {
  const s = loadData('stocks');
  return s || DEFAULT_STOCKS.slice();
}

export function saveStocks(stocks) {
  saveData('stocks', stocks);
  return stocks;
}

/* Orders */
export function getOrders() {
  const o = loadData('orders');
  return o || DEFAULT_ORDERS.slice();
}

export function saveOrders(orders) {
  saveData('orders', orders);
  return orders;
}


export function deleteOrder(order_id) {
  const orders = loadData('orders') || [];
  const orderToDelete = orders.find(o => o.order_id === order_id);
  if (orderToDelete && Array.isArray(orderToDelete.items)) {
    const currentStocks = getStocks();
    const updatedStocks = currentStocks.map(stockItem => {
      const orderItem = orderToDelete.items.find(it => it.product_id === stockItem.product_id);
      if (orderItem) {
        return { ...stockItem, quantity: (stockItem.quantity || 0) + (orderItem.quantity || 0) };
      }
      return stockItem;
    });
    saveStocks(updatedStocks);
  }
  const newOrders = orders.filter(o => o.order_id !== order_id);
  saveOrders(newOrders);
  return newOrders;
}