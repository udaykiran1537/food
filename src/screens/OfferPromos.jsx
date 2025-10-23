import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
  TextInput,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ConfettiCannon from "react-native-confetti-cannon";

const { width } = Dimensions.get("window");

// Helper to generate coupon
const generateCoupon = () =>
  "FOOD" + Date.now().toString().slice(-6) + Math.floor(Math.random() * 100);

const OfferGamesScreenRealistic = () => {
  const [points, setPoints] = useState(0);
  const [coupon, setCoupon] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // TAP FAST GAME STATE
  const [tapCount, setTapCount] = useState(0);
  const [tapTimer, setTapTimer] = useState(false);

  // QUICK MATH GAME STATE
  const [mathQuestion, setMathQuestion] = useState({});
  const [mathAnswer, setMathAnswer] = useState("");
  
  useEffect(() => {
    generateMathQuestion();
  }, []);

  // Generate simple math question
  const generateMathQuestion = () => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    setMathQuestion({ a, b, answer: a + b });
    setMathAnswer("");
  };

  // Add points and generate coupon
  const addPoints = async (earned) => {
    const newPoints = points + earned;
    setPoints(newPoints);

    if (newPoints >= 50 && !coupon) {
      const newCoupon = generateCoupon();
      setCoupon(newCoupon);
      setShowConfetti(true);

      try {
        const existingCoupons = await AsyncStorage.getItem("coupons");
        const coupons = existingCoupons ? JSON.parse(existingCoupons) : [];
        coupons.push({ code: newCoupon, points: newPoints, date: new Date().toLocaleString() });
        await AsyncStorage.setItem("coupons", JSON.stringify(coupons));
      } catch (err) {
        console.log(err);
      }

      Alert.alert("🎉 Congrats!", `You earned a coupon: ${newCoupon}`);
    }
  };

  // TAP FAST GAME LOGIC
  const handleTapFast = () => {
    if (!tapTimer) {
      setTapTimer(true);
      setTapCount(1);
      setTimeout(() => {
        addPoints(tapCount * 10);
        setTapCount(0);
        setTapTimer(false);
        Alert.alert("Tap Fast Game", `You scored ${tapCount * 10} points!`);
      }, 3000); // 3 seconds timer
    } else {
      setTapCount(tapCount + 1);
    }
  };

  // QUICK MATH GAME LOGIC
  const handleMathSubmit = () => {
    if (parseInt(mathAnswer) === mathQuestion.answer) {
      addPoints(20);
      Alert.alert("Quick Math", "Correct! +20 points");
    } else {
      Alert.alert("Quick Math", "Wrong answer!");
    }
    generateMathQuestion();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎮 Play Mini-Games & Earn Coupons</Text>
      <Text style={styles.points}>Points: {points}</Text>
      {coupon && <Text style={styles.coupon}>Your Coupon: {coupon}</Text>}

      {/* TAP FAST GAME */}
      <View style={styles.gameCard}>
        <Text style={styles.gameTitle}>Tap Fast Game</Text>
        <Text style={styles.gameDesc}>Tap the button as fast as you can for 3 sec!</Text>
        <TouchableOpacity style={styles.button} onPress={handleTapFast}>
          <Text style={styles.buttonText}>TAP</Text>
        </TouchableOpacity>
        <Text>Current Taps: {tapCount}</Text>
      </View>

      {/* QUICK MATH GAME */}
      <View style={styles.gameCard}>
        <Text style={styles.gameTitle}>Quick Math</Text>
        <Text style={styles.gameDesc}>
          Solve: {mathQuestion.a} + {mathQuestion.b} = ?
        </Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={mathAnswer}
          onChangeText={setMathAnswer}
        />
        <TouchableOpacity style={styles.button} onPress={handleMathSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>

      {showConfetti && <ConfettiCannon count={150} origin={{ x: width / 2, y: 0 }} fadeOut />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fd", paddingTop: 50, paddingHorizontal: 15 },
  header: { fontSize: 22, fontWeight: "bold", color: "#222", marginBottom: 10, textAlign: "center" },
  points: { fontSize: 16, color: "#555", marginBottom: 5, textAlign: "center" },
  coupon: { fontSize: 18, fontWeight: "700", color: "#FF4500", marginBottom: 15, textAlign: "center" },
  gameCard: { backgroundColor: "#fff", padding: 15, borderRadius: 12, marginBottom: 15, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 5, elevation: 3 },
  gameTitle: { fontSize: 18, fontWeight: "700", marginBottom: 5 },
  gameDesc: { fontSize: 14, color: "#555", marginBottom: 10 },
  button: { backgroundColor: "#FF512F", padding: 10, borderRadius: 8, alignItems: "center", marginBottom: 5 },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 8, marginBottom: 5 },
});

export default OfferGamesScreenRealistic;
