import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setCart, setFavorites } from "../redux/CartSlice"; // ✅ use setFavorites

const LoadCart = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const loadFromStorage = async () => {
      try {
        // ✅ Load cart
        const savedCart = await AsyncStorage.getItem("cart");
        if (savedCart) {
          dispatch(setCart(JSON.parse(savedCart)));
        }

        // ✅ Load favorites
        const savedFavorites = await AsyncStorage.getItem("favorites"); // ✅ must match CartSlice
        if (savedFavorites) {
          dispatch(setFavorites(JSON.parse(savedFavorites)));
        }
      } catch (error) {
        console.log("Error loading cart/favorites:", error);
      }
    };

    loadFromStorage();
  }, [dispatch]);

  return children;
};

export default LoadCart;
