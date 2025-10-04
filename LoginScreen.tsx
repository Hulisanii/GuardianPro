// App.tsx
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as WebBrowser from "expo-web-browser";
import * as AppleAuthentication from "expo-apple-authentication";
import * as Google from "expo-auth-session/providers/google";

WebBrowser.maybeCompleteAuthSession();

export default function App() {
  // Google OAuth request
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId:
      "331389813510-lkj0v7knvgv7jt3nj20lg87j0chpetmi.apps.googleusercontent.com",
    androidClientId:
      "331389813510-dedspgm3dt507iplj95bamgi43ou4mm7.apps.googleusercontent.com",
    webClientId:
      "331389813510-r1pna79mpd0f023iirdt0f5lh2c9dkp9.apps.googleusercontent.com",
  });

  const [appleAvailable, setAppleAvailable] = useState(false);

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      Alert.alert("Google Login Success", "Access token: " + authentication?.accessToken);
    } else if (response?.type === "error") {
      Alert.alert("Login failed", "Something went wrong during Google login.");
    }
  }, [response]);

  useEffect(() => {
    const checkAppleAvailability = async () => {
      try {
        const available = await AppleAuthentication.isAvailableAsync();
        setAppleAvailable(available);
      } catch {
        setAppleAvailable(false);
      }
    };
    checkAppleAvailability();
  }, []);

  const handleContinue = () => {
    Alert.alert("Continue", "Continue button clicked!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GuardianPro</Text>
      <Text style={styles.subtitle}>Create an account</Text>
      <Text style={styles.description}>
        Enter your email to sign up for this app
      </Text>

      {/* Email Input */}
      <TextInput
        style={styles.input}
        placeholder="email@domain.com"
        placeholderTextColor="#999"
        keyboardType="email-address"
      />

      {/* Continue Button */}
      <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>

      <Text style={styles.or}>or</Text>

      {/* Google Login */}
      <TouchableOpacity
        style={styles.socialButton}
        onPress={() => {
          if (request) {
            promptAsync();
          } else {
            Alert.alert("Error", "Google login not ready. Try again.");
          }
        }}
      >
        <Image
          source={require("../assets/google.png")}
          style={styles.imageIcon}
        />
        <Text style={styles.socialText}>Continue with Google</Text>
      </TouchableOpacity>

      {/* Apple Login */}
      {appleAvailable && (
        <AppleAuthentication.AppleAuthenticationButton
          buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
          buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
          cornerRadius={8}
          style={{ width: "100%", height: 44, marginBottom: 12 }}
          onPress={async () => {
            try {
              const credential = await AppleAuthentication.signInAsync({
                requestedScopes: [
                  AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
                  AppleAuthentication.AppleAuthenticationScope.EMAIL,
                ],
              });
              Alert.alert("Apple Login Success", JSON.stringify(credential));
            } catch (e: any) {
              if (e.code === "ERR_CANCELED") {
                Alert.alert("Cancelled", "Apple Sign-In was cancelled.");
              } else {
                Alert.alert("Error", "Apple Sign-In failed.");
              }
            }
          }}
        />
      )}

      {/* Terms */}
      <Text style={styles.terms}>
        By clicking continue, you agree to our{" "}
        <Text style={styles.link}>Terms of Service</Text> and{" "}
        <Text style={styles.link}>Privacy Policy</Text>.
      </Text>

      {/* Sign Up Link */}
      <Text style={styles.signupPrompt}>
        Don&apos;t have an account?{" "}
        <Text
          style={styles.signupLink}
          onPress={() => Alert.alert("Sign Up", "Redirect to sign up screen")}
        >
          Create one
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  description: {
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  continueBtn: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 25,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  continueText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  or: {
    textAlign: "center",
    color: "#888",
    marginBottom: 15,
    fontWeight: "bold",
  },
  socialButton: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
    justifyContent: "center",
    backgroundColor: "#fff",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
  },
  imageIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  socialText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
  },
  terms: {
    fontSize: 12,
    color: "#666",
    marginTop: 25,
    textAlign: "center",
  },
  link: {
    color: "#1e90ff",
  },
  signupPrompt: {
    marginTop: 12,
    fontSize: 13,
    color: "#444",
    textAlign: "center",
  },
  signupLink: {
    color: "#1e90ff",
    fontWeight: "bold",
  },
});
