import { createSlice } from '@reduxjs/toolkit';

const UserSlice = createSlice({
  name: 'Users',
  initialState: {
    currentUser: null,
  },
  reducers: {
    loadUser: (state, action) => {
      state.currentUser = action.payload;
    },
  },
});

export const { loadUser } = UserSlice.actions;
export default UserSlice.reducer;
