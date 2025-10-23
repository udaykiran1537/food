import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSelector, useDispatch } from "react-redux";
import { toggleFavorite } from "../redux/CartSlice";

const { width } = Dimensions.get("window");

const Liked = () => {
  const dispatch = useDispatch();
  const likedItems = useSelector((state) => state.cart.liked);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Image */}
      <Image source={{ uri: item.image_url }} style={styles.image} />

      {/* Details */}
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.price}>₹{item.cost}</Text>
        <Text style={styles.cuisine}>{item.cuisine_type || "Food"}</Text>
      </View>

      {/* Remove button */}
      <TouchableOpacity
        style={styles.heartBtn}
        onPress={() => dispatch(toggleFavorite(item))}
      >
        <Ionicons name="heart" size={22} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>❤️ Liked Items</Text>

      {likedItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={70} color="#ccc" />
          <Text style={styles.emptyText}>No liked items yet 💔</Text>
          <Text style={styles.subText}>
            Start liking items to see them here!
          </Text>
        </View>
      ) : (
        <FlatList
          data={likedItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  list: { padding: 16 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginBottom: 14,
    borderRadius: 14,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
    width: width - 32,
    alignSelf: "center",
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: "#f2f2f2",
  },
  details: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "700", color: "#111" },
  price: { fontSize: 14, fontWeight: "600", color: "#FF4500", marginTop: 4 },
  cuisine: { fontSize: 13, color: "#777", marginTop: 2 },
  heartBtn: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: "#fff",
    elevation: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyText: { fontSize: 18, fontWeight: "600", color: "#999", marginTop: 12 },
  subText: { fontSize: 14, color: "#aaa", marginTop: 4 },
});

export default Liked;
