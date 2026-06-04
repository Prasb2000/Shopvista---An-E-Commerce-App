import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], isOpen: false },
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) existing.qty += 1;
      else state.items.push({ ...action.payload, qty: 1 });
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    updateQty(state, action) {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) item.qty = action.payload.qty;
    },
    toggleCart(state) { state.isOpen = !state.isOpen; },
    closeCart(state) { state.isOpen = false; },
  }
});

export const { addToCart, removeFromCart, updateQty, toggleCart, closeCart } = cartSlice.actions;
export default cartSlice.reducer;
