import { createSlice } from '@reduxjs/toolkit';

// Store only cart items. Derive counts and totals so they cannot become stale.
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload: product }) {
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        });
      }
    },
    removeItem(state, { payload: id }) {
      state.items = state.items.filter((item) => item.id !== id);
    },
    updateQuantity(state, { payload: { id, quantity } }) {
      // A quantity is a positive whole number; Delete explicitly removes a line.
      if (!Number.isSafeInteger(quantity) || quantity < 1) return;
      const item = state.items.find((entry) => entry.id === id);
      if (item) item.quantity = quantity;
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export const selectCartItems = (state) => state.cart.items;
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectTotalCost = (state) =>
  state.cart.items.reduce(
    (totalCents, item) => totalCents + Math.round(item.price * 100) * item.quantity,
    0,
  ) / 100;

export default cartSlice.reducer;
