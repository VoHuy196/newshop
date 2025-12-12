import { useState, useEffect } from 'react';
import { Cart } from '../models/cart';
import { saveData, loadData, saveStocks, getStocks } from '../services/storage';
import { Order, DEFAULT_ORDERS } from '../models/order';

export const useCart = () => {
  const [cart, setCart] = useState(new Cart());

  useEffect(() => {
    const savedCart = loadData('cart');
    if (savedCart) {
      const newCart = new Cart(savedCart.sale_date);
      newCart.items = savedCart.items;
      newCart.calculateAmount && newCart.calculateAmount();
      setCart(newCart);
    }
  }, []);

  const addToCart = (product, quantity = 1) => {
    const currentStocks = getStocks();
    const stockItem = currentStocks.find(stock => stock.product_id === product.product_id);

    if (!stockItem || stockItem.quantity < quantity) {
      alert("Hết hàng!");
      return;
    }

    const newCart = new Cart(cart.sale_date);
    newCart.items = [...cart.items];
    newCart.addItem(product.product_id, product.price, quantity);
    setCart(newCart);
    saveData('cart', newCart);

    // Update stock - decrease quantity
    
    const updatedStocks = currentStocks.map(stock => {
      if (stock.product_id === product.product_id) {
        return {
          ...stock,
          quantity: Math.max(0, stock.quantity - quantity)
        };
      }
      return stock;
    });
    saveStocks(updatedStocks);
  };

  const removeItem = (product_id) => {
    const removedItem = cart.items.find(item => item.product_id === product_id);
    const quantityToReturn = removedItem ? removedItem.quantity : 0;

    const newCart = new Cart(cart.sale_date);
    newCart.items = cart.items.filter(item => item.product_id !== product_id);
    setCart(newCart);
    saveData('cart', newCart);

   
    if (quantityToReturn > 0) {
      const currentStocks = getStocks();
      const updatedStocks = currentStocks.map(stock => {
        if (stock.product_id === product_id) {
          return {
            ...stock,
            quantity: stock.quantity + quantityToReturn
          };
        }
        return stock;
      });
      saveStocks(updatedStocks);
    }
  };

  const checkout = () => {
    const orders = loadData('orders') || [];
    const newOrder = new Order(
      orders.length + 1,
      cart.sale_date,
      cart.items
    );
    orders.push(newOrder);
    saveData('orders', orders);
    setCart(new Cart());
    saveData('cart', null);
  };

  return { cart, addToCart, removeItem, checkout };
};