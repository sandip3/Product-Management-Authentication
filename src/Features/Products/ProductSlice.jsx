import { createSlice } from '@reduxjs/toolkit';

const ProductSlice = createSlice({
  name: 'Products',
  initialState: {
    Products: [],
  },
  reducers: {
    laodProduct: (state, action) => {
      state.Products = action.payload;
    },
  },
});

export const { laodProduct } = ProductSlice.actions;
export default ProductSlice.reducer;
