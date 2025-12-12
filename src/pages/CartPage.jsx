import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, clearCart } from '../redux/slices/cartSlice';
import { restoreStock } from '../redux/slices/productsSlice';
import { addOrder } from '../redux/slices/ordersSlice';
import CartTable from '../components/CartTable';
import { createOrder } from '../models/order';

const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  const orders = useSelector(state => state.orders);

  const handleRemoveItem = (product_id) => {
    const item = cart.items.find(i => i.product_id === product_id);
    if (item) {
      dispatch(restoreStock({ product_id, quantity: item.quantity }));
    }
    dispatch(removeFromCart(product_id));
  };

  const handleCheckout = () => {
    if (cart.items.length === 0) {
      alert('Cart is empty!');
      return;
    }

    // Generate next order_id
    const nextOrderId = orders.length > 0 ? Math.max(...orders.map(o => o.order_id)) + 1 : 1;

    // Create plain order object
    const newOrder = createOrder(
      nextOrderId,
      cart.sale_date,
      cart.items,
      0.1, // tax
      0    // discount
    );

    dispatch(addOrder(newOrder));
    dispatch(clearCart());
    alert('Order placed successfully!');
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart</h2>
      <CartTable
        cartItems={cart.items}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

export default CartPage;