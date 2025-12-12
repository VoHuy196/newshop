import React, { useState, useEffect } from 'react';
import OrderTable from '../components/OrderTable';
import { getOrders, deleteOrder } from '../services/storage';
import { useDispatch, useSelector } from 'react-redux';
import { deleteOrderAction } from '../redux/slices/ordersSlice';
import { restoreStock } from '../redux/slices/productsSlice';

const OrdersPage = () => {
  const dispatch = useDispatch();
  const orders = useSelector(state => state.orders);

  const handleCancel = (order_id) => {
    if (!window.confirm(`Cancel order #${order_id}?`)) return;

    const orderToDelete = orders.find(o => o.order_id === order_id);
    if (orderToDelete && orderToDelete.items) {
      // Return items to stock
      orderToDelete.items.forEach(item => {
        dispatch(restoreStock({ product_id: item.product_id, quantity: item.quantity }));
      });
    }

    dispatch(deleteOrderAction(order_id));
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Orders</h2>
      <OrderTable orders={orders} onCancelOrder={handleCancel} />
    </div>
  );
};

export default OrdersPage;