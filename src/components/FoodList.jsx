import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, TextInput, Text, TouchableOpacity } from 'react-native';
import FoodCard from './FoodCard';
import Ionicons from "react-native-vector-icons/Ionicons";
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ✅ Sort options
const sortOptions = [
  { id: 'Lowest', label: 'Sort by Lowest' },
  { id: 'Highest', label: 'Sort by Highest' },
];

const FoodList = ({ onRestaurantPress }) => {
  const [searchInput, setSearchInput] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [restaurantsList, setRestaurantsList] = useState([]);
  const [totalRestaurants, setTotalRestaurants] = useState(0);
  const [jwtToken, setJwtToken] = useState(null);

  const limit = 10;

  // ✅ Get token from AsyncStorage
  useEffect(() => {
    const getToken = async () => {
      const token = await AsyncStorage.getItem("jwt_token");
      setJwtToken(token);
    };
    getToken();
  }, []);

  // ✅ Fetch API
  const fetchRestaurants = async () => {
    if (!jwtToken) return; // Wait for token

    let apiUrl = `https://apis.ccbp.in/restaurants-list?limit=${limit}`;

    if (searchInput) {
      apiUrl = `https://apis.ccbp.in/restaurants-list?search=${searchInput}&limit=${limit}`;
    } else if (sortOption) {
      apiUrl = `https://apis.ccbp.in/restaurants-list?sort_by_rating=${sortOption}&limit=${limit}`;
    }

    const opts = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    };

    try {
      const res = await fetch(apiUrl, opts);
      if (res.ok) {
        const data = await res.json();
        setRestaurantsList(data.restaurants || []);
        setTotalRestaurants(data.total || 0);
        console.log("Fetched Restaurants:", data.restaurants);
      } else {
        setRestaurantsList([]);
        setTotalRestaurants(0);
      }
    } catch (e) {
      console.error("API Error:", e);
      setRestaurantsList([]);
      setTotalRestaurants(0);
    }
  };

  // ✅ Refetch whenever search or sort changes
  useEffect(() => {
    fetchRestaurants();
  }, [searchInput, sortOption, jwtToken]);

  // ✅ Render each restaurant
  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => onRestaurantPress(item.id)} // send id to parent
    >
      <FoodCard
        title={item.name}
        price={item.cost_for_two}
        imageSource={item.image_url}
        rating={item.user_rating.rating}
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* 🔍 Search Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={24} color="gray" style={{ marginRight: 8 }} />
        <TextInput
          placeholder="Search"
          placeholderTextColor="gray"
          style={styles.searchInput}
          value={searchInput}
          onChangeText={setSearchInput}
        />
      </View>

      <Text style={{fontSize:40, fontFamily:'Roboto',fontWeight:'700',margin:20 }}>
        Popular Restaurants
      </Text>

      {/* 📌 Sort Dropdown */}
      <View style={styles.sortFlex}>
        <Ionicons name="filter" size={24} color="black" style={{ marginRight: 8 }} />
        <Picker
          selectedValue={sortOption}
          onValueChange={(itemValue) => setSortOption(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Sort by" value="" />
          {sortOptions.map((opt) => (
            <Picker.Item key={opt.id} label={opt.label} value={opt.id} />
          ))}
        </Picker>
      </View>

      {/* 🏷️ Total Restaurants */}
      <Text style={styles.totalText}>Total Restaurants: {totalRestaurants}</Text>

      {/* 🍴 Food List */}
      <FlatList
        data={restaurantsList}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        horizontal={true}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f8f8f8",
    paddingHorizontal: 10,
  },
  listContainer: {
    paddingBottom: 20,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 30,
    marginVertical: 10,
    paddingHorizontal: 10,
    height: 50,
    backgroundColor: "#fff",
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  sortFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 10,
  },
  picker: {
    flex: 1,
    height: 50,
  },
  totalText: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    height: 30,
  },
});

export default FoodList;
