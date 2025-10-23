import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Image,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { clearCart } from "../redux/CartSlice";
import RazorpayCheckout from "react-native-razorpay";
import ConfettiCannon from "react-native-confetti-cannon";
import AsyncStorage from "@react-native-async-storage/async-storage"; // 👈 you missed this

const Payment = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { cartItems = [] } = route.params || {};

  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [finalAmount, setFinalAmount] = useState(0);
  const [successModal, setSuccessModal] = useState(false);

  useEffect(() => {
    let total = 0;
    cartItems.forEach((item) => {
      total += item.cost * item.quantity;
    });

    const taxAmount = total * 0.1; // 10% tax

    setSubtotal(total);
    setTax(taxAmount);
    setFinalAmount(total + taxAmount);
  }, [cartItems]);

  const handlePayment = () => {
    const options = {
      description: "Order Payment",
      image:
        "https://w7.pngwing.com/pngs/93/992/png-transparent-razorpay-logo-tech-companies.png",
      currency: "INR",
      key: "rzp_test_RGZKgIIV8m4YHe", // replace with your Razorpay key
      amount: finalAmount * 100,
      name: "UDAY",
      prefill: {
        email: "void@razorpay.com",
        contact: "9191919191",
        name: "Razorpay Software",
      },
      theme: { color: "#FF4500" },
    };

    RazorpayCheckout.open(options)
      .then(async () => {
        setSuccessModal(true);

        // ✅ Save order before clearing cart
        const newOrder = {
          id: Date.now().toString(),
          items: cartItems,
          amount: finalAmount,
          date: new Date().toLocaleString(),
          status: "Paid",
        };

        try {
          const existingOrders = await AsyncStorage.getItem("orders");
          const orders = existingOrders ? JSON.parse(existingOrders) : [];
          orders.push(newOrder);
          await AsyncStorage.setItem("orders", JSON.stringify(orders));
          console.log("✅ Order saved:", orders);
        } catch (err) {
          console.log("❌ Error saving order:", err);
        }

        // now clear cart
        dispatch(clearCart());

        // ✅ Close modal after 3s and navigate to Home
        setTimeout(() => {
          setSuccessModal(false);
          navigation.navigate("Drawer");
        }, 3000);
      })
      .catch((error) => {
        console.log(`Error: ${error.code} | ${error.description}`);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Payment Summary</Text>

      <ScrollView style={styles.card}>
        {cartItems.map((item, index) => (
          <View key={index} style={styles.cartCard}>
            <View style={styles.cartRow}>
              {item.image_url && (
                <Image source={{ uri: item.image_url }} style={styles.itemImage} />
              )}
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.itemName}>
                  {item.name} x {item.quantity}
                </Text>
                <Text style={styles.itemDesc}>
                  {item.description || "Delicious freshly prepared food."}
                </Text>
              </View>
              <Text style={styles.itemPrice}>
                ₹{(item.cost * item.quantity).toLocaleString("en-IN")}
              </Text>
            </View>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Subtotal</Text>
          <Text style={styles.value}>₹{subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Tax (10%)</Text>
          <Text style={styles.value}>₹{tax.toFixed(2)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.totalText}>Final Amount</Text>
          <Text style={styles.totalText}>₹{finalAmount.toFixed(2)}</Text>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
        <Text style={styles.payButtonText}>
          Continue to Pay ₹{finalAmount.toFixed(2)}
        </Text>
      </TouchableOpacity>

      {/* Success Modal */}
      <Modal transparent={true} visible={successModal} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.successIcon}>✅</Text>
            <Text style={styles.modalTitle}>Payment Successful</Text>
            <Text style={styles.modalText}>
              Your order has been placed successfully 🎉
            </Text>
          </View>
        </View>

        {/* Confetti Effect */}
        {successModal && (
          <ConfettiCannon count={150} origin={{ x: 200, y: 0 }} fadeOut />
        )}
      </Modal>
    </View>
  );
};

export default Payment;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F8FA", padding: 16 },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    elevation: 3,
  },
  cartCard: {
    backgroundColor: "#fdfdfd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#eee",
  },
  cartRow: { flexDirection: "row", alignItems: "center" },
  itemImage: { width: 50, height: 50, borderRadius: 8 },
  itemName: { fontSize: 16, fontWeight: "600", color: "#333" },
  itemPrice: { fontSize: 16, fontWeight: "700", color: "#0a0a0aff" },
  itemDesc: { fontSize: 13, color: "#777", marginTop: 4 },
  divider: { borderBottomColor: "#ddd", borderBottomWidth: 1, marginVertical: 12 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  label: { fontSize: 15, color: "#555" },
  value: { fontSize: 15, fontWeight: "600", color: "#000" },
  totalText: { fontSize: 18, fontWeight: "700", color: "#000" },
  payButton: {
    backgroundColor: "#FF4500",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  payButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    elevation: 5,
  },
  successIcon: { fontSize: 40, marginBottom: 10 },
  modalTitle: { fontSize: 20, fontWeight: "700", marginBottom: 6 },
  modalText: { fontSize: 15, color: "#555", textAlign: "center", marginBottom: 16 },
});
