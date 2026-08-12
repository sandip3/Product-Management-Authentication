import { configureStore } from '@reduxjs/toolkit';

import cartSlice from '../Features/Cart/CartSlice';
import userSlice from '../Features/Users/UserSlice';
import productSlice from '../Features/Products/ProductSlice';

export const store = configureStore({
  reducer: {
    cartsReducer: cartSlice,
    usersReducer: userSlice,
    productReducer: productSlice,
  },
});
