import React, { useEffect, useState, useRef } from "react";
import {
  PermissionsAndroid,
  View,
  StyleSheet,
  ActivityIndicator,
  Platform,
  Text,
  Button,
} from "react-native";
import Geolocation from "@react-native-community/geolocation";
import MapView, { Marker } from "react-native-maps";

type CoordsType = {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  speed?: number;
} | null;

const Maps = () => {
  const [coords, setCoords] = useState<CoordsType>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const mapRef = useRef<MapView | null>(null);

  // Request location permission and start watching
  const requestLocationPermission = async (): Promise<(() => void) | undefined> => {
    try {
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Location Permission",
            message:
              "This app needs access to your location to show your live position on the map.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log("✅ Location permission granted");
          setPermissionDenied(false);
          return startLocationTracking();
        } else {
          console.log("❌ Location permission denied");
          setPermissionDenied(true);
        }
      } else {
        // iOS auto-handles permission
        setPermissionDenied(false);
        return startLocationTracking();
      }
    } catch (err) {
      console.warn("⚠️ Permission error:", err);
    }
  };

  // Get initial location once
  const getInitialPosition = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude, accuracy, altitude, speed } = position.coords;
          setCoords({
            latitude,
            longitude,
            accuracy: accuracy ?? undefined,
            altitude: altitude ?? undefined,
            speed: speed ?? undefined,
          });
          resolve();
        },
        (error) => {
          console.warn("❌ Error getting initial position:", error);
          reject(error);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );
    });
  };

  // Start watching position changes
  const startLocationTracking = (): (() => void) => {
    console.log("📡 Starting location watch...");
    const watchId = Geolocation.watchPosition(
      (position) => {
        console.log("📍 New location update:", position.coords);
        const { latitude, longitude, accuracy, altitude, speed } = position.coords;
        setCoords({
          latitude,
          longitude,
          accuracy: accuracy ?? undefined,
          altitude: altitude ?? undefined,
          speed: speed ?? undefined,
        });

        // Animate map to user location
        if (mapRef.current) {
          mapRef.current.animateToRegion(
            {
              latitude,
              longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            },
            1000
          );
        }
      },
      (error) => {
        console.log("❌ Location error:", error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 5,
        interval: 5000,
        fastestInterval: 2000,
        timeout: 15000,
      }
    );

    // Return cleanup function
    return () => Geolocation.clearWatch(watchId);
  };

  useEffect(() => {
    let cleanupWatch: (() => void) | undefined;

    const start = async () => {
      await getInitialPosition(); // Get initial pos first
      cleanupWatch = await requestLocationPermission(); // then request permission & start watching
    };

    start();

    // Cleanup watcher on unmount
    return () => {
      if (cleanupWatch) cleanupWatch();
    };
  }, []);

  // Show retry UI if permission denied
  if (permissionDenied) {
    return (
      <View style={styles.container}>
        <Text style={{ marginBottom: 10, fontSize: 16, color: "red" }}>
          Location permission denied. Please enable it to use the app.
        </Text>
        <Button title="Retry Permission" onPress={requestLocationPermission} />
      </View>
    );
  }

  // Show loader until we have coords
  if (!coords) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: coords.latitude,
          longitude: coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{
            latitude: coords.latitude,
            longitude: coords.longitude,
          }}
          title="My Location"
          description={`Accuracy: ${coords.accuracy ?? "N/A"} m, Speed: ${
            coords.speed ?? "N/A"
          } m/s`}
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  map: {
    flex: 1,
    width: "100%",
  },
});

export default Maps;
