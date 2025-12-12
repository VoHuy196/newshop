import { createSlice } from '@reduxjs/toolkit';
import { getOrders, saveData } from '../../services/storage';

const ordersSlice = createSlice({
  name: 'orders',
  initialState: getOrders() || [],
  reducers: {
    addOrder: (state, action) => {
      const order = action.payload;
      
      const plainOrder = order.toPlainObject ? order.toPlainObject() : order;
      state.push(plainOrder);
      saveData('orders', state);
    },

    deleteOrderAction: (state, action) => {
      const order_id = action.payload;
      const filtered = state.filter(o => o.order_id !== order_id);
      saveData('orders', filtered);
      return filtered;
    },

    setOrdersAction: (state, action) => {
      return action.payload;
    },
  },
});

export const { addOrder, deleteOrderAction, setOrdersAction } = ordersSlice.actions;
export default ordersSlice.reducer;