import { createSlice } from '@reduxjs/toolkit';

const CartSlice = createSlice({
  name: 'Carts',
  initialState: {
    Carts: [],
  },
  reducers: {
    loadCart: (state, action) => {
      state.Carts = action.payload;
    },
  },
});

export const { loadCart } = CartSlice.actions;
export default CartSlice.reducer;
