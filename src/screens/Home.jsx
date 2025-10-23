import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from "react-native-vector-icons/Ionicons";
import Carousel from '../components/Carousel';
import FoodList from '../components/FoodList';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

const Home = () => {
  const navigation = useNavigation();
  console.log(navigation,"------navigation")
  const cartItems = useSelector((state) => state.cart.items);

  // ✅ Count unique items only
  const cartCount = cartItems.length;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* 🔹 Header */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginHorizontal: 10,
          alignItems: 'center',
          height: "12%",
        }}
      >
        {/* Drawer Button */}
        <TouchableOpacity onPress={() => navigation?.openDrawer()}>
          <Ionicons name="menu-outline" size={30} />
        </TouchableOpacity>

        {/* Cart Button with Badge */}
        <TouchableOpacity
          onPress={() => navigation.navigate("Cart")}
          style={{ position: "relative", padding: 5 }}
        >
          <Ionicons name="cart-outline" size={28} color="#333" />

          {/* 🔹 Badge Count */}
          {cartCount > 0 && (
            <View
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                backgroundColor: "#ff4500",
                borderRadius: 10,
                minWidth: 18,
                height: 18,
                justifyContent: "center",
                alignItems: "center",
                paddingHorizontal: 4,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 12, fontWeight: "700" }}>
                {cartCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* 🔹 Carousel + Food List */}
      <Carousel />
      <FoodList
        onRestaurantPress={(id) =>
          navigation.navigate("RestaurantDetails", { id })
        }
      />
    </View>
  );
};

export default Home;
