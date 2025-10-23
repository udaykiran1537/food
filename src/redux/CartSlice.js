import { createSlice } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Save cart to AsyncStorage
const saveCartToStorage = async (cart) => {
  try {
    await AsyncStorage.setItem("cart", JSON.stringify(cart));
  } catch (error) {
    console.log("Error saving cart:", error);
  }
};

// Save favorites to AsyncStorage
const saveLikesToStorage = async (liked) => {
  try {
    await AsyncStorage.setItem("favorites", JSON.stringify(liked));
  } catch (error) {
    console.log("Error saving favorites:", error);
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],   // cart items
    liked: [],   // liked items
  },
  reducers: {
    // Load cart from AsyncStorage
    setCart: (state, action) => {
      state.items = action.payload;
    },

    // Load favorites from AsyncStorage
    setFavorites: (state, action) => {
      state.liked = action.payload;
    },

    addItem: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }

      saveCartToStorage(state.items);
    },

    increment: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        item.quantity += 1;
        saveCartToStorage(state.items);
      }
    },

    decrement: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter((i) => i.id !== action.payload);
      }
      saveCartToStorage(state.items);
    },

    clearCart: (state) => {
      state.items = [];
      AsyncStorage.removeItem("cart");
    },

    // ✅ Toggle favorite (handles both id and full object)
    toggleFavorite: (state, action) => {
      const payload = action.payload;
      const id = typeof payload === "object" ? payload.id : payload;

      if (!id) return; // invalid payload

      const exists = state.liked.find((fav) => fav.id === id);

      if (exists) {
        // remove if already liked
        state.liked = state.liked.filter((fav) => fav.id !== id);
      } else {
        // add to favorites (store object if available, else {id})
        if (typeof payload === "object") {
          state.liked = [...state.liked, payload];
        } else {
          state.liked = [...state.liked, { id }];
        }
      }

      saveLikesToStorage(state.liked);
    },

    clearFavorites: (state) => {
      state.liked = [];
      AsyncStorage.removeItem("favorites");
    },
  },
});

export const {
  setCart,
  setFavorites,   // ✅ use this (not setLiked)
  addItem,
  increment,
  decrement,
  clearCart,
  toggleFavorite,
  clearFavorites,
} = cartSlice.actions;

export default cartSlice.reducer;
