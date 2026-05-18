import { createSlice } from '@reduxjs/toolkit';

interface UiState {
  cartOpen: boolean;
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: { cartOpen: false } as UiState,
  reducers: {
    openCart: (state) => { state.cartOpen = true; },
    closeCart: (state) => { state.cartOpen = false; },
    toggleCart: (state) => { state.cartOpen = !state.cartOpen; },
  },
});

export const { openCart, closeCart, toggleCart } = uiSlice.actions;
export default uiSlice.reducer;
