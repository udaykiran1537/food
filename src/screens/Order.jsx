import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

const OrderHistoryScreen = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const savedOrders = await AsyncStorage.getItem("orders");
      if (savedOrders) {
        let parsedOrders = JSON.parse(savedOrders);

        // ✅ Show latest first
        parsedOrders = parsedOrders.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );

        setOrders(parsedOrders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.log("❌ Error fetching orders:", err);
    }
  };

  // Refresh every time user opens history screen
  useFocusEffect(
    useCallback(() => {
      fetchOrders();
    }, [])
  );

  const renderOrder = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.status}>{item.status}</Text>
      </View>

      <Text style={styles.amount}>₹{item.amount.toFixed(2)}</Text>

      {item.items.map((food, index) => (
        <Text key={index} style={styles.item}>
          {food.name} x {food.quantity}
        </Text>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Order History</Text>

      {orders.length === 0 ? (
        <Text style={styles.empty}>No orders found.</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      {orders.length > 0 && (
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={async () => {
            await AsyncStorage.removeItem("orders");
            setOrders([]);
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>
            Clear History
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default OrderHistoryScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F8FA", padding: 16 },
  header: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#eee",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  date: { fontSize: 13, color: "#555" },
  amount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FF4500",
    marginBottom: 8,
  },
  status: { fontSize: 14, color: "green", fontWeight: "600" },
  item: { fontSize: 14, color: "#333", marginBottom: 2 },
  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#999",
    fontSize: 16,
  },
  clearBtn: {
    backgroundColor: "red",
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
});
