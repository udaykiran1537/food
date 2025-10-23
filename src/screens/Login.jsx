import React, { useState, useEffect } from "react";
import { View, Text, Pressable, Image, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

const Login = () => {
  const navigation = useNavigation();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState(""); // ✅ New email state
  const [phone, setPhone] = useState(""); // ✅ New phone state
  const [errors, setErrors] = useState({});

  // ✅ Save token and navigate
  const onSubmitSuccess = async (jwtToken) => {
    try {
      await AsyncStorage.setItem("jwt_token", jwtToken);
      await AsyncStorage.setItem("username", userName);
      await AsyncStorage.setItem("email", email);   // ✅ Store email
      await AsyncStorage.setItem("phone", phone);   // ✅ Store phone
      navigation.replace('BottomTabs'); // Use replace for consistency
    } catch (error) {
      console.log("Error saving data", error);
    }
  };

  const onSubmitFailure = (errorMsg) => {
    Alert.alert("Login Failed", errorMsg);
    console.log("Submission failed:", errorMsg);
  };

  // ✅ Check auth on mount
  

  // ✅ Simple validation
  const validate = () => {
    let newErrors = {};
    if (userName.trim().length < 3) {
      newErrors.userName = "Username must be at least 3 characters";
    }
    if (password.trim().length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (email.trim().length < 5 || !email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }
    if (phone.trim().length < 10) {
      newErrors.phone = "Enter a valid phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ API call
  const submitForm = async () => {
    if (!validate()) return;

    const userDetails = { username: userName, password };
    const url = "https://apis.ccbp.in/login";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token);
        console.log("Login Success");
      } else {
        onSubmitFailure(data.error_msg);
        console.log("Login Failed:", data.error_msg);
      }
    } catch (error) {
      onSubmitFailure("Something went wrong!");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F6F6F9" }}>
      {/* Logo Section */}
      <View style={{ justifyContent: "center", alignItems: "center", height: "30%", backgroundColor: "#FFF" }}>
        <Image style={{ width: 180, height: 180 }} source={require("../assets/logo/logo.png")} />
      </View>

      {/* Form */}
      <View style={{ flex: 1, padding: 20, paddingBottom: 120 }}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={[styles.input, { borderBottomColor: errors.userName ? "red" : "#ed1b1bff" }]}
          placeholder="Enter username"
          autoCapitalize="none"
          value={userName}
          onChangeText={setUserName}
        />
        {errors.userName && <Text style={styles.error}>{errors.userName}</Text>}

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={[styles.input, { borderBottomColor: errors.password ? "red" : "#da4242ff" }]}
          placeholder="Enter password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={[styles.input, { borderBottomColor: errors.email ? "red" : "#ed1b1bff" }]}
          placeholder="Enter email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={[styles.input, { borderBottomColor: errors.phone ? "red" : "#ed1b1bff" }]}
          placeholder="Enter phone number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}
      </View>

      {/* Button */}
      <View style={styles.fixedButtonWrapper}>
        <TouchableOpacity onPress={submitForm} style={styles.button}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  label: { fontSize: 14, color: "gray", marginTop: 20 },
  input: { borderBottomWidth: 1, paddingVertical: 6, fontSize: 16, color: "black" },
  error: { fontSize: 12, color: "red", marginTop: 4 },
  fixedButtonWrapper: { position: "absolute", bottom: 30, left: 20, right: 20 },
  button: { width: "100%", backgroundColor: "#FA4A0C", paddingVertical: 20, borderRadius: 36, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 20, fontWeight: "600" },
});

export default Login;
