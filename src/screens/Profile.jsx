import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, StyleSheet, TouchableOpacity,
  ScrollView, useColorScheme, TextInput, Alert
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SubscriptionCarousel from '../components/SubscriptionCarousel';
import Geolocation from '@react-native-community/geolocation';
import Geocoder from '@pandudud/react-native-geocoder';
import { useNavigation } from '@react-navigation/native';

export default function HomeProfileScreen() {
  const navigation = useNavigation();
  const isDark = useColorScheme() === 'dark';

  const [name, setName] = useState('Customer Name');
  const [email, setEmail] = useState('customer@example.com');
  const [phone, setPhone] = useState('9876543210');
  const [city, setCity] = useState('Fetching...');
  const [address, setAddress] = useState('Fetching address...');
  const [coords, setCoords] = useState({ latitude: 37.78825, longitude: -122.4324 });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    (async () => {
      const storedName = await AsyncStorage.getItem('username');
      if (storedName) setName(storedName);
      const storedMail = await AsyncStorage.getItem('email');
      if (storedMail) setEmail(storedMail);
      const storedPhone = await AsyncStorage.getItem('phone');
      if (storedPhone) setPhone(storedPhone);
    })();

    // Location tracking
    const watchId = Geolocation.watchPosition(
      async pos => {
        const { latitude, longitude } = pos.coords;
        setCoords({ latitude, longitude });
        try {
          const res = await Geocoder.geocodePosition({ lat: latitude, lng: longitude });
          if (res.length > 0) {
            setCity(res[0].locality || res[0].subLocality || '—');
            setAddress(res[0].formattedAddress || '—');
          }
        } catch (e) {
          setAddress('Address not found');
        }
      },
      err => {
        setAddress('Unable to get location');
      },
      { enableHighAccuracy: true, distanceFilter: 10, interval: 5000 }
    );

    return () => Geolocation.clearWatch(watchId);
  }, []);

  return (
    <ScrollView style={[styles.container, isDark && styles.darkBg]}>
      {/* Map Cover */}
      <View style={styles.mapWrapper}>
        <MapView
          style={styles.map}
          region={{
            ...coords,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker coordinate={coords} title="You are here" description={address} />
        </MapView>
        <TouchableOpacity
          style={styles.settingsBtn}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={styles.settingsIcon}>⚙</Text>
        </TouchableOpacity>
      </View>

      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        <Image
          source={{ uri: 'https://bootdey.com/img/Content/avatar/avatar6.png' }}
          style={styles.avatar}
        />
      </View>

      {/* Subscription Carousel */}
      <SubscriptionCarousel />

      {/* Profile Card */}
      <View style={[styles.card, isDark ? styles.darkCard : styles.lightCard]}>
        <Text style={[styles.name, isDark && styles.darkText]}>{name}</Text>
        <Text style={[styles.role, isDark && styles.darkSubtitle]}>Delivery Customer</Text>

        {/* Contact Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Info</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>📧 Email:</Text>
            {isEditing ? (
              <TextInput
                style={[styles.input, isDark && styles.darkInput]}
                value={email}
                onChangeText={setEmail}
              />
            ) : (
              <Text style={[styles.value, isDark && styles.darkText]}>{email}</Text>
            )}
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>📞 Phone:</Text>
            {isEditing ? (
              <TextInput
                style={[styles.input, isDark && styles.darkInput]}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            ) : (
              <Text style={[styles.value, isDark && styles.darkText]}>{phone}</Text>
            )}
          </View>
        </View>

        {/* Location */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>🏙 City:</Text>
            <Text style={[styles.value, isDark && styles.darkText]}>{city}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>📍 Address:</Text>
            <Text style={[styles.value, isDark && styles.darkText]}>{address}</Text>
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>🍴 Favorite Food:</Text>
            <Text style={[styles.value, isDark && styles.darkText]}>Masala Dosa</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>🌐 Language:</Text>
            <Text style={[styles.value, isDark && styles.darkText]}>Telugu</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.editBtn]}
            onPress={() => setIsEditing(prev => !prev)}
          >
            <Text style={styles.buttonText}>{isEditing ? 'Save' : 'Edit Profile'}</Text>
          </TouchableOpacity>
          {!isEditing && (
            <TouchableOpacity
              style={[styles.button, styles.ordersBtn]}
              onPress={() => navigation.navigate('OrderHistory')}
            >
              <Text style={styles.buttonText}>Order History</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7f7f6' },
  darkBg: { backgroundColor: '#121212' },

  // Map cover
  mapWrapper: {
    width: '100%',
    height: 220,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    overflow: 'hidden',
    elevation: 5,
  },
  map: { width: '100%', height: '100%' },
  settingsBtn: {
    position: 'absolute',
    top: 18,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 50,
    padding: 10,
    elevation: 5,
  },
  settingsIcon: { fontSize: 18, fontWeight: 'bold', color: '#ff5722' },

  // Avatar
  avatarWrapper: {
    alignItems: 'center',
    marginTop: -65,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#e2e8f0',
    elevation: 5,
  },

  // Card
  card: {
    width: '92%',
    alignSelf: 'center',
    borderRadius: 25,
    padding: 20,
    marginTop: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  lightCard: { backgroundColor: '#fff' },
  darkCard: { backgroundColor: '#1e1e1e' },

  // Text
  name: { fontSize: 24, fontWeight: '700', textAlign: 'center' },
  role: { fontSize: 14, textAlign: 'center', marginBottom: 15, color: '#ff5722' },
  darkText: { color: '#fff' },
  darkSubtitle: { color: '#ccc' },

  section: { marginVertical: 12 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#ff5722', marginBottom: 8 },

  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 6 },
  label: { fontSize: 14, fontWeight: '600', color: '#475569' },
  value: { fontSize: 14, flex: 1, textAlign: 'right', color: '#1e293b' },
  input: { borderBottomWidth: 1, borderBottomColor: '#ff7043', flex: 1, fontSize: 14, textAlign: 'right' },
  darkInput: { borderBottomColor: '#ff7043', color: '#fff' },

  // Buttons
  buttonRow: { flexDirection: 'row', marginTop: 20 },
  button: {
    flex: 1,
    paddingVertical: 14,
    marginHorizontal: 8,
    borderRadius: 28,
    alignItems: 'center',
    elevation: 3,
  },
  editBtn: { backgroundColor: '#ff7043' },
  ordersBtn: { backgroundColor: '#0284c7' },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
