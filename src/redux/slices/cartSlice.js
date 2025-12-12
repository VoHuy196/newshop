
import { createSlice } from '@reduxjs/toolkit';
import { loadData, saveData } from '../../services/storage';


const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};


const loadInitialState = () => {
  const savedCart = loadData('cart');
  if (savedCart) {
   
    return {
      items: savedCart.items || [],
      amount: calculateTotal(savedCart.items || []),
      sale_date: savedCart.sale_date || new Date().toISOString().split('T')[0]
    };
  }
  
  return {
    items: [],
    amount: 0,
    sale_date: new Date().toISOString().split('T')[0]
  };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: loadInitialState(),
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity } = action.payload;
      const existingItem = state.items.find(item => item.product_id === product.product_id);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        
        state.items.push({ 
          product_id: product.product_id, 
          name: product.name, 
          price: product.price, 
          quantity 
        });
      }
      
     
      state.amount = calculateTotal(state.items);
      
     
      saveData('cart', state);
    },
    
    removeFromCart: (state, action) => {
      const product_id = action.payload;
      state.items = state.items.filter(item => item.product_id !== product_id);
      
      
      state.amount = calculateTotal(state.items);
      
      saveData('cart', state);
    },
    
    clearCart: (state) => {
      state.items = [];
      state.amount = 0;
      state.sale_date = new Date().toISOString().split('T')[0];
      saveData('cart', state);
    }
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;