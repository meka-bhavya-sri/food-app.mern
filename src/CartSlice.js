
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find(
        (item) => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    increaseQuantity: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.find(
        (item) => item.name === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else if (item) {
        return state.filter(
          (food) => food.name !== action.payload
        );
      }
    },

    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.name !== action.payload
      );
    }
  }
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} = cartSlice.actions;

export default cartSlice.reducer;
