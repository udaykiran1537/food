import React, { useEffect, useState, useRef } from 'react';
import { View, Image, StyleSheet, Dimensions, FlatList, ActivityIndicator, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.95;
const ITEM_HEIGHT = 100;
const SPACING = 10;

const Carousel = () => {
  const [offerslist, setOfferslist] = useState([]);
  const [loading, setLoading] = useState(true);
  const flatListRef = useRef(null);
  const currentIndex = useRef(0);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const jwtToken = await AsyncStorage.getItem('jwt_token');
        if (!jwtToken) return;

        const opts = {
          method: 'GET',
          headers: { Authorization: `Bearer ${jwtToken}` },
        };

        const res = await fetch('https://apis.ccbp.in/restaurants-list/offers', opts);
        if (res.ok) {
          const data = await res.json();
          setOfferslist(data.offers);
        } else {
          console.error('Failed to fetch offers', res.status);
        }
      } catch (e) {
        console.error('Error fetching offers:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  // Auto-scroll logic
  useEffect(() => {
    if (!offerslist.length) return;

    const interval = setInterval(() => {
      currentIndex.current = (currentIndex.current + 1) % offerslist.length;
      flatListRef.current.scrollToIndex({
        index: currentIndex.current,
        animated: true,
      });
    }, 3000); // scroll every 3 seconds

    return () => clearInterval(interval);
  }, [offerslist]);

  if (loading) {
    return (
      <View style={{ height: ITEM_HEIGHT + 20, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#FA4A0C" />
      </View>
    );
  }

  if (!offerslist.length) {
    return (
      <View style={{ height: ITEM_HEIGHT + 20, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No offers available</Text>
      </View>
    );
  }

  return (
    <View style={{ height: ITEM_HEIGHT + 40 }}>
      <FlatList
        ref={flatListRef}
        data={offerslist}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH + SPACING * 2}
        decelerationRate="fast"
        renderItem={({ item }) => (
          <View style={{ marginHorizontal: SPACING, borderRadius: 15, overflow: 'hidden' }}>
            <Image
              source={{ uri: item.image_url }}
              style={{ width: ITEM_WIDTH, height: '100%' }}
              resizeMode="cover"
            />
          </View>
        )}
      />
    </View>
  );
};

export default Carousel;
