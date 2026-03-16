import { createSlice } from "@reduxjs/toolkit";
const STORAGE_KEYS_CART = "cart-mango";

const getStoredCart = () => {
  try {
    const cart = localStorage.getItem(STORAGE_KEYS_CART);
    const parsed = cart ? JSON.parse(cart) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    localStorage.removeItem(STORAGE_KEYS_CART);
    return [];
  }
};

const saveCart = (items) => {
  try {
    localStorage.setItem(STORAGE_KEYS_CART, JSON.stringify(items));
  } catch {
    console.warn("Failed To Save Cart", error);
  }
};

const calculateTotals = (items = []) => {
  let totalItems = 0;
  let totalAmount = 0;
  for (const item of items) {
    totalItems += item.quantity;
    totalAmount += item.price * item.quantity;
  }
  return { totalItems, totalAmount };
};

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    item: getStoredCart() || [],
    ...calculateTotals(getStoredCart()),
  },
  reducers: {
    addToCart: (state, action) => {
      console.log(action.payload);
      const existingItem = state.item?.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity || 1;
      } else {
        state.item?.push({
          ...action.payload,
          quantity: action.payload.quantity || 1,
        });
      }
      Object.assign(state, calculateTotals(state.item));
      saveCart(state.item);
    },

    // remove items from cart
    removeToCart: (state, action) => {
      state.item = state.item.filter(
        (itemValue) => itemValue.id !== action.payload,
      );
      Object.assign(state, calculateTotals(state.item));
      saveCart(state.item);
    },
    // update Quantity
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        state.item = state.item.filter((itemValue) => itemValue.id !== id);
      } else {
        const selectedItem = state.item.find(
          (itemValue) => itemValue.id === id,
        );
        if (selectedItem) {
          selectedItem.quantity = quantity;
        }
        // for (const allItemValues of state.item) {
        //   if (allItemValues.id === selectedItem.id) {
        //     allItemValues.quantity = quantity;
        //   }
        // }
      }
      Object.assign(state, calculateTotals(state.item));
      saveCart(state.item);
    },

    // clear all items from cart
    clearCart: (state) => {
      state.item = [];
      state.totalAmount = 0;
      state.totalItems = 0;
      localStorage.removeItem(STORAGE_KEYS_CART);
    },
  },
});

export const { addToCart, removeToCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
