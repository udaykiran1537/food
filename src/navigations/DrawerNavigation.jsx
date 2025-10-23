// DrawerNavigation.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import Ionicons from "react-native-vector-icons/Ionicons";
import AsyncStorage from '@react-native-async-storage/async-storage';

import Order from '../screens/Order';
import Home from '../screens/Home';
import OfferPromos from '../screens/OfferPromos';
import BottomTabs from './BottomTabs';

const Drawer = createDrawerNavigator();

// Custom Drawer Content
function CustomDrawerContent(props) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleConfirmLogout = async () => {
    try {
      await AsyncStorage.removeItem("token");
      await AsyncStorage.clear();
      console.log("User logged out, storage cleared.");
      setShowLogoutModal(false);
      props.navigation.replace("Login");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.drawerContainer}
      >
        <View style={styles.header}>
          <Image
            style={styles.logo}
            source={require("../assets/logo/logo.png")}
            resizeMode="contain"
          />
        </View>
        <DrawerItemList
          {...props}
          itemStyle={styles.drawerItem}
          labelStyle={styles.drawerLabel}
        />
      </DrawerContentScrollView>

      {/* 🔽 Stylish Logout button at bottom */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => setShowLogoutModal(true)}
        >
          <Ionicons
            name="log-out-outline"
            size={22}
            color="#ff4500"
            style={styles.logoutIcon}
          />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* 🔽 Custom Modal for Logout */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showLogoutModal}
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Ionicons name="alert-circle-outline" size={60} color="#ff4500" />
            <Text style={styles.modalTitle}>Logout?</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to log out from the app?
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowLogoutModal(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.modalButton, styles.logoutConfirmButton]}
                onPress={handleConfirmLogout}
              >
                <Text style={styles.logoutConfirmText}>Logout</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default function DrawerNavigation() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: styles.drawer,
        drawerActiveTintColor: '#ffffff',
        drawerInactiveTintColor: '#333333',
        drawerActiveBackgroundColor: '#ff4500',
        drawerLabelStyle: styles.drawerLabel,
        sceneContainerStyle: { backgroundColor: '#f9f9f9', marginVertical: 20 },
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="Home"
        component={BottomTabs}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Orders"
        component={Order}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="receipt-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="OfferPromo"
        component={OfferPromos}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="pricetags-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawer: {
    backgroundColor: '#ffffff',
    width: 280,
  },
  drawerContainer: {
    flex: 1,
    paddingTop: 0,
  },
  header: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
  },
  logo: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  drawerItem: {
    marginVertical: 5,
    borderRadius: 8,
  },
  drawerLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  logoutContainer: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: "#fef3f2", // light red background
  },
  logoutIcon: {
    marginRight: 10,
  },
  logoutText: {
    color: '#ff4500',
    fontSize: 16,
    fontWeight: '600',
  },

  // 🔽 Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 15,
    color: "#111",
  },
  modalMessage: {
    fontSize: 15,
    textAlign: "center",
    color: "#555",
    marginVertical: 10,
  },
  modalActions: {
    flexDirection: "row",
    marginTop: 20,
  },
  modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: "#f0f0f0",
  },
  logoutConfirmButton: {
    backgroundColor: "#ff4500",
  },
  cancelText: {
    color: "#333",
    fontSize: 15,
    fontWeight: "600",
  },
  logoutConfirmText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
