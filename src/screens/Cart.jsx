import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../redux/CartSlice";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const renderCartItem = ({ item }) => (
    <View style={styles.cartCard}>
      {/* Food Image */}
      {item.image_url && (
        <Image source={{ uri: item.image_url }} style={styles.foodImage} />
      )}

      {/* Info */}
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodDesc}>
          {item.description || "Delicious freshly prepared food."}
        </Text>

        {/* Price with discount style */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
          <Text style={styles.oldPrice}>
            ₹{(item.cost * 1.2).toLocaleString("en-IN")}
          </Text>
          <Text style={styles.foodPrice}>
            ₹{(item.cost * item.quantity).toLocaleString("en-IN")}
          </Text>
        </View>
      </View>

      {/* Quantity Controls */}
      <View style={styles.quantityContainer}>
        <TouchableOpacity
          style={[styles.qtyBtn, { backgroundColor: "#ff6666" }]}
          onPress={() => dispatch(decrement(item.id))}
        >
          <Ionicons name="remove" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.qtyText}>{item.quantity}</Text>
        <TouchableOpacity
          style={[styles.qtyBtn, { backgroundColor: "#4CAF50" }]}
          onPress={() => dispatch(increment(item.id))}
        >
          <Ionicons name="add" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty 🛒</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderCartItem}
            contentContainerStyle={{ paddingBottom: 120 }}
          />

          {/* Footer with Total */}
          <View style={styles.footer}>
            <View>
              <Text style={styles.totalLabel}>Grand Total</Text>
              <Text style={styles.totalText}>
                ₹{totalAmount.toLocaleString("en-IN")}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={() =>
                navigation.navigate("Payment", {
                  cartItems,
                  totalAmount,
                })
              }
            >
              <Ionicons name="cart" size={18} color="#fff" />
              <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  emptyText: {
    fontSize: 18,
    color: "#777",
    textAlign: "center",
    marginTop: 50,
  },
  cartCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 14,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  foodImage: { width: 70, height: 70, borderRadius: 10 },
  foodName: { fontSize: 16, fontWeight: "700", color: "#111" },
  foodDesc: { fontSize: 13, color: "#666", marginTop: 2 },
  foodPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#080808ff",
    marginLeft: 6,
  },
  oldPrice: {
    fontSize: 13,
    color: "#999",
    textDecorationLine: "line-through",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
  },
  qtyBtn: {
    padding: 6,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  qtyText: { fontSize: 16, fontWeight: "600", color: "#333" },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 8,
  },
  totalLabel: { fontSize: 14, color: "#777" },
  totalText: { fontSize: 20, fontWeight: "700", color: "#111" },
  checkoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FF4500",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 2,
  },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "600", marginLeft: 6 },
});

export default Cart;
