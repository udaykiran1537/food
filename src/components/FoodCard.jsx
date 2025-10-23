import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const FoodCard = ({ title, price, imageSource, rating }) => {
  return (
    <View style={styles.card}>
      <Image
        source={
          typeof imageSource === 'string'
            ? { uri: imageSource }
            : imageSource
        }
        style={styles.image}
        resizeMode="cover"
      />

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      <View style={styles.row}>
        <Text style={styles.price}>${price}</Text>
        <Text style={styles.rating}>⭐ {rating}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: width * 0.45,   // fixed width
    height: 220,           // ✅ fixed height for equal size
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 5,
    margin: 10,
    marginTop: 30, // to accommodate the image overflow
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 10,
    position: 'relative',
    top: -40,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
    height: 40, // fixed height to ensure equal size
    width: '90%',
    marginTop: -30, // adjust for image overlap
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ff4500',
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    color: '#555',
  },
});

export default FoodCard;
