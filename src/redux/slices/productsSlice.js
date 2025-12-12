import { createSlice } from '@reduxjs/toolkit';
import { getProducts, getStocks, saveProducts, saveStocks } from '../../services/storage';


const initialState = {
  items: getProducts(),
  stocks: getStocks(),
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    
    addProduct: (state, action) => {
      const newProduct = action.payload;
      state.items.push(newProduct);
      state.stocks.push({ product_id: newProduct.product_id, quantity: newProduct.stock || 0 });
      
      saveProducts(state.items);
      saveStocks(state.stocks);
    },

     restoreStock: (state, action) => {
      const { product_id, quantity } = action.payload;
      const stockItem = state.stocks.find(s => s.product_id === product_id);
      if (stockItem) {
        stockItem.quantity += quantity;
        saveStocks(state.stocks);
      }
    },
    
    reduceStock: (state, action) => {
      const { product_id, quantity } = action.payload;
      const stockItem = state.stocks.find(s => s.product_id === product_id);
      if (stockItem) {
        stockItem.quantity -= quantity;
        saveStocks(state.stocks);
      }
    },
    
   
    updateProductInfo: (state, action) => {
      const { product_id, updates } = action.payload;
      const index = state.items.findIndex(p => p.product_id === product_id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...updates };
        
        
        if (updates.stock !== undefined) {
           const stockItem = state.stocks.find(s => s.product_id === product_id);
           if (stockItem) stockItem.quantity = updates.stock;
           saveStocks(state.stocks);
        }
        saveProducts(state.items);
      }
    },
    deleteProductItem: (state, action) => {
      const product_id = action.payload;
      state.items = state.items.filter(p => p.product_id !== product_id);
      state.stocks = state.stocks.filter(s => s.product_id !== product_id);
      saveProducts(state.items);
      saveStocks(state.stocks);
    }
  },
});

export const { addProduct, reduceStock, restoreStock,  updateProductInfo, deleteProductItem } = productsSlice.actions;
export default productsSlice.reducer;