import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons/static";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authAPI } from "../api/client";
import HomeScreen from "./HomeScreen";
import MainTabs from "../navigation/MainTabs";
const SignupScreen = ({ navigation })=> {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

 const handleSubmit = async () => {
  if (!name || !email || !password || !confirmPassword) {
    Alert.alert("Error", "Please fill all fields");
    return;
  }

  if (password !== confirmPassword) {
    Alert.alert("Error", "Passwords do not match");
    return;
  }

  try {
    setLoading(true);

    const res = await authAPI.signup(
      name.trim(),
      email.trim(),
      password
    );

    const token = res.data.token;

    await AsyncStorage.setItem("token", token);

    navigation.replace("MainTabs");
  } catch (error) {
    Alert.alert(
      "Signup Failed",
      error.response?.data?.message || "Something went wrong"
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#333" />
        </TouchableOpacity>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.helper}>Join SafeOpsX for smart, safe travel planning.</Text>

        <Text style={styles.label}>NAME</Text>
        <View style={styles.inputRow}>
          <Ionicons name="person-outline" size={18} color="#888" />
          <TextInput style={styles.input} placeholder="Your name" value={name} onChangeText={setName} />
        </View>

        <Text style={styles.label}>EMAIL ADDRESS</Text>
        <View style={styles.inputRow}>
          <Ionicons name="mail-outline" size={18} color="#888" />
          <TextInput
            style={styles.input}
            placeholder="alex.morgan@example.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <Text style={styles.label}>PASSWORD</Text>
        <View style={styles.inputRow}>
          <Ionicons name="lock-closed-outline" size={18} color="#888" />
          <TextInput
            style={styles.input}
            placeholder="At least 6 characters"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword((s) => !s)}>
            <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={18} color="#888" />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>CONFIRM PASSWORD</Text>
        <View style={styles.inputRow}>
          <Ionicons name="lock-closed-outline" size={18} color="#888" />
          <TextInput
            style={styles.input}
            placeholder="Re-enter your password"
            secureTextEntry={!showConfirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity onPress={() => setShowConfirmPassword((s) => !s)}>
            <Ionicons name={showConfirmPassword ? "eye-off-outline" : "eye-outline"} size={18} color="#888" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.continueBtn} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.continueText}>{loading ? "Please wait..." : "Create Account"}</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.orText}>OR CONTINUE WITH</Text>

        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-google" size={18} color="#333" />
          <Text style={styles.socialText}>Continue with Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-apple" size={18} color="#333" />
          <Text style={styles.socialText}>Continue with Apple</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-facebook" size={18} color="#333" />
          <Text style={styles.socialText}>Continue with Facebook</Text>
        </TouchableOpacity>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.replace("Login")}>
            <Text style={styles.link}>Log In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default SignupScreen
const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 50 },
  backBtn: { marginBottom: 12, width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 6 },
  helper: { color: "#666", marginBottom: 24 },
  label: { fontSize: 11, color: "#888", marginBottom: 6, letterSpacing: 0.5 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e2e8",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    gap: 8,
  },
  input: { flex: 1, fontSize: 15 },
  link: { color: "#4F46E5", fontSize: 13, fontWeight: "700" },
  continueBtn: {
    backgroundColor: "#4F46E5",
    borderRadius: 24,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
  },
  continueText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  orText: { textAlign: "center", color: "#999", fontSize: 12, marginVertical: 20 },
  socialBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#e2e2e8",
    borderRadius: 24,
    paddingVertical: 12,
    marginBottom: 12,
  },
  socialText: { fontWeight: "600", color: "#333" },
  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 12, marginBottom: 20 },
  footerText: { color: "#666", fontSize: 13 },
});
