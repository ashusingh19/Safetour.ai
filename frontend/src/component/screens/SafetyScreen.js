import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList, Alert } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons/static";
import { safetyAPI } from "../api/client";

const SafetyScreen = () =>{
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [sending, setSending] = useState(false);

  const handleSOS = async () => {
    try {
      await safetyAPI.sos({ lat: 0, lng: 0, label: "Current location" });
      Alert.alert("SOS Sent", "Emergency contacts and support notified.");
    } catch {
      Alert.alert("Error", "Could not send SOS.");
    }
  };

  const handleSend = async () => {
    if (!message.trim()) return;
    const userMsg = { role: "user", content: message };
    const updated = [...chat, userMsg];
    setChat(updated);
    setMessage("");
    setSending(true);
    try {
      const res = await safetyAPI.askAssistant(userMsg.content, chat);
      setChat([...updated, { role: "assistant", content: res.data.reply }]);
    } catch {
      setChat([...updated, { role: "assistant", content: "Sorry, I couldn't reach the assistant right now." }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Safety & Voice Assistant</Text>

      <TouchableOpacity style={styles.sosCard} onPress={handleSOS}>
        <Ionicons name="shield-checkmark" size={28} color="#fff" />
        <Text style={styles.sosTitle}>Trigger SOS</Text>
        <Text style={styles.sosSub}>Alerts your emergency contacts instantly</Text>
      </TouchableOpacity>

      <FlatList
        style={{ flex: 1, marginVertical: 16 }}
        data={chat}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === "user" ? styles.bubbleUser : styles.bubbleAI]}>
            <Text style={item.role === "user" ? styles.bubbleTextUser : styles.bubbleTextAI}>{item.content}</Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ask about safety, routes, or plans..."
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend} disabled={sending}>
          <Ionicons name="send" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default SafetyScreen

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 16 },
  sosCard: { backgroundColor: "#EF4444", borderRadius: 16, padding: 18, alignItems: "flex-start" },
  sosTitle: { color: "#fff", fontWeight: "700", fontSize: 16, marginTop: 8 },
  sosSub: { color: "rgba(255,255,255,0.85)", fontSize: 12, marginTop: 2 },
  bubble: { padding: 12, borderRadius: 14, marginBottom: 8, maxWidth: "80%" },
  bubbleUser: { backgroundColor: "#4F46E5", alignSelf: "flex-end" },
  bubbleAI: { backgroundColor: "#f0f0f5", alignSelf: "flex-start" },
  bubbleTextUser: { color: "#fff" },
  bubbleTextAI: { color: "#333" },
  inputRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  input: { flex: 1, borderWidth: 1, borderColor: "#e2e2e8", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10 },
  sendBtn: { backgroundColor: "#4F46E5", borderRadius: 20, width: 40, height: 40, alignItems: "center", justifyContent: "center" },
});
