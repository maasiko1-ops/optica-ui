import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  productId: string;
  name: string;
  imageUrl?: string;
  price: number;
  discountPrice?: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  promoCode?: string;
  discountAmount: number;
  total: number;
}

const initialState: CartState = {
  items: [],
  discountAmount: 0,
  total: 0,
};

function calcTotal(items: CartItem[], discount: number): number {
  const subtotal = items.reduce(
    (sum, i) => sum + (i.discountPrice ?? i.price) * i.quantity,
    0
  );
  return Math.max(0, subtotal - discount);
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCart(state, action: PayloadAction<CartState>) {
      return action.payload;
    },
    addItem(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find((i) => i.productId === action.payload.productId);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      state.total = calcTotal(state.items, state.discountAmount);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.productId !== action.payload);
      state.total = calcTotal(state.items, state.discountAmount);
    },
    updateQuantity(state, action: PayloadAction<{ productId: string; quantity: number }>) {
      const item = state.items.find((i) => i.productId === action.payload.productId);
      if (item) item.quantity = action.payload.quantity;
      state.total = calcTotal(state.items, state.discountAmount);
    },
    clearCart(state) {
      state.items = [];
      state.discountAmount = 0;
      state.promoCode = undefined;
      state.total = 0;
    },
  },
});

export const { setCart, addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
