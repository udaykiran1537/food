import { configureStore } from "@reduxjs/toolkit";
import CartSlice from "./CartSlice";  // 👈 same name as file


const store = configureStore({
  reducer: {
    cart: CartSlice, 
     // 👈 directly use CartSlice here
  },
});

export default store;
