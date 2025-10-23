import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
  Animated,
  Easing,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSelector, useDispatch } from "react-redux";
import { addItem, increment, decrement, toggleFavorite } from "../redux/CartSlice";

const { width } = Dimensions.get("window");

const RestaurantDetails = ({ route, navigation }) => {
  const { id } = route.params || {};
  const [jwtToken, setJwtToken] = useState(null);
  const [restaurantDetails, setRestaurantDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const favorites = useSelector((state) => state.cart.liked);

  // ✅ Animation for cart icon
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: 1,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -1,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 100,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const shakeInterpolation = shakeAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ["-10deg", "10deg"],
  });

  // Load JWT token
  useEffect(() => {
    const getToken = async () => {
      const token = await AsyncStorage.getItem("jwt_token");
      setJwtToken(token);
    };
    getToken();
  }, []);

  // Fetch restaurant details
  useEffect(() => {
    if (!jwtToken || !id) return;

    const fetchRestaurantDetails = async () => {
      try {
        const response = await fetch(
          `https://apis.ccbp.in/restaurants-list/${id}`,
          { headers: { Authorization: `Bearer ${jwtToken}` } }
        );
        if (response.ok) {
          const data = await response.json();
          setRestaurantDetails(data);
        } else console.error("Failed to fetch restaurant details");
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRestaurantDetails();
  }, [jwtToken, id]);

  // Persist favorites to AsyncStorage whenever Redux favorites change
  useEffect(() => {
    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem("favorites", JSON.stringify(favorites));
      } catch (error) {
        console.log("Error saving favorites:", error);
      }
    };
    saveFavorites();
  }, [favorites]);

  // Persist cart to AsyncStorage whenever cart changes
  useEffect(() => {
    const saveCart = async () => {
      try {
        await AsyncStorage.setItem("cart", JSON.stringify(cartItems));
      } catch (error) {
        console.log("Error saving cart:", error);
      }
    };
    saveCart();
  }, [cartItems]);

  if (isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#FF4500" />
        <Text>Loading restaurant...</Text>
      </View>
    );
  }

  if (!restaurantDetails) {
    return (
      <View style={styles.loader}>
        <Text>Restaurant details not found.</Text>
      </View>
    );
  }

  const {
    name,
    cuisine,
    location,
    cost_for_two,
    rating,
    reviews_count,
    image_url,
    food_items,
  } = restaurantDetails;

  const costText = `₹${cost_for_two.toLocaleString("en-IN")}`;

  const renderFoodItem = ({ item }) => {
    const cartItem = cartItems.find((cart) => cart.id === item.id);
    const isFavorite = favorites.some((fav) => fav.id === item.id);

    return (
      <View style={styles.cartCard}>
        <Image source={{ uri: item.image_url }} style={styles.cartImage} />
        <View style={styles.cartDetails}>
          <Text style={styles.cartName}>{item.name}</Text>
          <Text style={styles.cartCuisine}>{item.cuisine_type}</Text>
          <Text style={styles.cartPrice}>₹{item.cost}</Text>
        </View>

        <View style={styles.actionContainer}>
          {cartItem ? (
            <View style={styles.qtyWrapper}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => dispatch(decrement(item.id))}>
                <Text style={styles.qtyBtnText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{cartItem.quantity}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => dispatch(increment(item.id))}>
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.addBtn} onPress={() => dispatch(addItem(item))}>
              <Text style={styles.addBtnText}>Add</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.heartButton} onPress={() => dispatch(toggleFavorite(item))}>
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={22}
            color={isFavorite ? "#FF4500" : "#bbb"}
          />
        </TouchableOpacity>
      </View>
    );
  };

  const Header = () => (
    <View>
      <Image source={{ uri: image_url }} style={styles.banner} />
      <View style={styles.infoCard}>
        <Text style={styles.title}>{name}</Text>
        {cuisine && (
          <View style={styles.chip}>
            <Text style={styles.chipText}>{cuisine}</Text>
          </View>
        )}
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={18} color="#666" />
          <Text style={styles.locationText}>{location}</Text>
        </View>
        <View style={styles.statsRow}>
          <View style={[styles.statPill, { backgroundColor: "#2E7D32" }]}>
            <Ionicons name="star" size={14} color="#fff" />
            <Text style={styles.statText}>{Number(rating).toFixed(1)}</Text>
          </View>
          <View style={[styles.statPill, { backgroundColor: "#1565C0" }]}>
            <Ionicons name="chatbubbles-outline" size={14} color="#fff" />
            <Text style={styles.statText}>{reviews_count} reviews</Text>
          </View>
          <View style={[styles.statPill, { backgroundColor: "#EF6C00" }]}>
            <Ionicons name="wallet-outline" size={14} color="#fff" />
            <Text style={styles.statText}>{costText} for two</Text>
          </View>
        </View>
      </View>
      <Text style={styles.sectionTitle}>🍴 Menu</Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={food_items}
        renderItem={renderFoodItem}
        keyExtractor={(_, index) => index.toString()}
        ListHeaderComponent={Header}
        ListEmptyComponent={<Text style={styles.noMenuText}>No food items available</Text>}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* ✅ Floating Cart Icon */}
      <Animated.View style={[styles.cartFloating, { transform: [{ rotate: shakeInterpolation }] }]}>
        <TouchableOpacity
          style={styles.cartBtn}
          onPress={() => navigation.navigate("Cart")} // 👈 navigate to Cart screen
        >
          <Ionicons name="cart" size={28} color="#fff" />
          {cartItems.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartItems.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  banner: { width: "100%", height: 220 },
  infoCard: {
    marginHorizontal: 16,
    marginTop: -18,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  title: { fontSize: 22, fontWeight: "700", color: "#222", marginBottom: 8 },
  chip: {
    alignSelf: "flex-start",
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 10,
  },
  chipText: { color: "#334155", fontWeight: "600", fontSize: 12 },
  locationRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  locationText: { marginLeft: 6, color: "#555", flex: 1, fontSize: 14 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 4 },
  statPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  statText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginHorizontal: 16,
    marginTop: 18,
    marginBottom: 8,
    color: "#111827",
  },
  cartCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 14,
    padding: 12,
    elevation: 3,
    alignItems: "center",
    position: "relative",
  },
  cartImage: { width: 80, height: 80, borderRadius: 10, backgroundColor: "#f5f5f5" },
  cartDetails: { flex: 1, marginLeft: 12 },
  cartName: { fontSize: 16, fontWeight: "700", color: "#222" },
  cartCuisine: { fontSize: 13, color: "#666", marginVertical: 2 },
  cartPrice: { fontSize: 15, fontWeight: "700", color: "#080808ff", marginTop: 2 },
  actionContainer: { justifyContent: "center", marginTop: 40 },
  addBtn: {
    backgroundColor: "#FF4500",
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  addBtnText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  qtyWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  qtyBtn: { backgroundColor: "#FF4500", borderRadius: 6, paddingHorizontal: 10, paddingVertical: 6 },
  qtyBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  qtyValue: { fontSize: 15, fontWeight: "600", minWidth: 24, textAlign: "center" },
  heartButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    padding: 6,
    elevation: 2,
  },

  // ✅ Floating Cart Icon
  cartFloating: {
    position: "absolute",
    bottom: 24,
    right: 24,
  },
  cartBtn: {
    backgroundColor: "#FF4500",
    padding: 16,
    borderRadius: 50,
    elevation: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  badge: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
    minWidth: 18,
    alignItems: "center",
  },
  badgeText: { color: "#FF4500", fontWeight: "700", fontSize: 12 },
});

export default RestaurantDetails;
