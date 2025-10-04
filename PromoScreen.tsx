import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function PromoScreen() {
  const [promoCode, setPromoCode] = useState("");

  const handleContinue = () => {
    if (promoCode.trim()) {
      Alert.alert("Success", `Promo code "${promoCode}" applied!`);
      setPromoCode(""); // clear input
    } else {
      Alert.alert("Error", "Please enter a promo code before continuing.");
    }
  };

  const handleSkip = () => {
    Alert.alert("Skipped", "No promo code applied.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter promo code</Text>

      <TextInput
        style={styles.input}
        placeholder="Promo code"
        value={promoCode}
        onChangeText={setPromoCode}
      />

      <Text style={styles.subtitle}>
        The promo will be applied to your next ride.
      </Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleContinue}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.skipButton]} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#f5f0e8",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: "auto", // pushes buttons to bottom
  },
  button: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
  skipButton: {
    backgroundColor: "#006d5b",
  },
  skipText: {
    color: "#fff",
    fontSize: 16,
  },
});
