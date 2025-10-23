import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Dimensions } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const { width } = Dimensions.get("window");

const plans = [
  {
    id: "1",
    name: "Basic",
    price: "$5 / month",
    features: ["✓ 10 Orders per month", "✓ Email Support", "✓ Standard Features"],
    icon: "star-outline",
    color: "#60A5FA", // Shiny Sky Blue
  },
  {
    id: "2",
    name: "Pro",
    price: "$15 / month",
    features: ["✓ Unlimited Orders", "✓ Priority Support", "✓ Exclusive Features"],
    icon: "star-half-outline",
    color: "#34D399", // Fresh Emerald Green
  },
  {
    id: "3",
    name: "Premium",
    price: "$25 / month",
    features: ["✓ Unlimited Everything", "✓ 24/7 Support", "✓ VIP Features"],
    icon: "star",
    color: "#F59E0B", // Premium Shiny Gold
  },
];

const SubscriptionPage = () => {
  const renderPlan = ({ item }) => (
    <View style={[styles.card, { borderColor: item.color }]}>
      {/* Glowing Icon */}
      <Ionicons name={item.icon} size={38} color={item.color} style={styles.icon} />
      <Text style={[styles.planName, { color: item.color }]}>{item.name}</Text>
      <Text style={styles.planPrice}>{item.price}</Text>
      {item.features.map((feature, index) => (
        <Text key={index} style={styles.feature}>
          {feature}
        </Text>
      ))}
      <TouchableOpacity style={[styles.button, { backgroundColor: item.color }]}>
        <Text style={styles.buttonText}>Subscribe</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✨ Choose Your Plan ✨</Text>
      <FlatList
        data={plans}
        renderItem={renderPlan}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        snapToInterval={width * 0.8}
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB", // Light elegant background
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827", // Dark premium text
    textAlign: "center",
    marginBottom: 20,
  },
  list: {
    paddingHorizontal: 20,
  },
  card: {
    width: width * 0.7,
    backgroundColor: "#FFFFFF", // Clean white card
    borderRadius: 20,
    padding: 20,
    marginRight: 20,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 8,
    borderWidth: 1.5,
  },
  icon: {
    marginBottom: 10,
    textShadowColor: "rgba(255,215,0,0.7)", // glowing effect
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  planName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  planPrice: {
    fontSize: 18,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 12,
  },
  feature: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 4,
  },
  button: {
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});

export default SubscriptionPage;
