import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const Splash = () => {
  const navigation = useNavigation();
  const logoScale = useRef(new Animated.Value(0)).current;
  const buttonTranslateY = useRef(new Animated.Value(50)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;

  // ✅ Animations
  useEffect(() => {
    Animated.sequence([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(buttonTranslateY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(buttonOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  // ✅ Check token only when button is clicked
  const onPressStart = async () => {
    try {
      const jwtToken = await AsyncStorage.getItem('jwt_token');
      if (jwtToken) {
        // ✅ If logged in → go to Drawer
        navigation.replace('Drawer');
      } else {
        // ❌ If not logged in → go to Login
        navigation.replace('Login');
      }
    } catch (error) {
      console.log('Error checking auth:', error);
      navigation.replace('Login'); // fallback
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Circles */}
      <View style={styles.backgroundCircleLarge} />
      <View style={styles.backgroundCircleSmall} />

      {/* Logo */}
      <View style={styles.logoWrapper}>
        <Animated.View style={{ transform: [{ scale: logoScale }] }}>
          <Image
            source={require('../assets/logo/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>
      </View>

      {/* Get Started Button */}
      <Animated.View
        style={[
          styles.buttonWrapper,
          {
            opacity: buttonOpacity,
            transform: [{ translateY: buttonTranslateY }],
          },
        ]}
      >
        <TouchableOpacity style={styles.button} onPress={onPressStart}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF4500',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundCircleLarge: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width * 0.75,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    top: -width * 0.8,
    left: -width * 0.25,
  },
  backgroundCircleSmall: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    bottom: -width * 0.4,
    right: -width * 0.2,
  },
  logoWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 180,
    height: 180,
  },
  buttonWrapper: {
    marginBottom: 60,
  },
  button: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  buttonText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FF4500',
  },
});

export default Splash;
