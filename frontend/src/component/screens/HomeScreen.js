import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Image, Alert } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons/static";
import { safetyAPI, tripAPI } from "../api/client";


const QUICK_DESTINATIONS = ["Lisbon", "Kyoto", "Vancouver", "Iceland", "Tokyo"];

 const HomeScreen = ({ navigation }) => {
  const [search, setSearch] = useState("");
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    tripAPI
      .list()
      .then((res) => setTrips(res.data.trips))
      .catch(() => {});
  }, []);

  const handleSOS = async () => {
    try {
      await safetyAPI.sos({ lat: 0, lng: 0, label: "Current location" });
      Alert.alert("SOS Sent", "Your emergency contacts and support have been notified.");
    } catch (err) {
      Alert.alert("Error", "Could not send SOS. Check your connection.");
    }
  };

  const activeTrip = trips[0];

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Good morning, Alex</Text>
          <Image source={{ uri: "https://i.pravatar.cc/100" }} style={styles.avatar} />
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Where do you want to go?"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
          {QUICK_DESTINATIONS.map((d) => (
            <TouchableOpacity key={d} style={styles.chip}>
              <Text style={styles.chipText}>{d}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("PlanTrip")}>
            <Ionicons name="sparkles" size={20} color="#4F46E5" />
            <Text style={styles.actionTitle}>Plan Trip</Text>
            <Text style={styles.actionSub}>AI Assistant</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("Safety")}>
            <Ionicons name="shield-checkmark" size={20} color="#4F46E5" />
            <Text style={styles.actionTitle}>Safety</Text>
            <Text style={styles.actionSub}>Live Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}
          onPress={ () => navigation.navigate('HotelDetails')}
          >
            <Ionicons name="bed" size={20} color="#4F46E5" />
            <Text style={styles.actionTitle}>Hotels</Text>
            <Text style={styles.actionSub}>Find Stays</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended for You</Text>
          <Text style={styles.seeAll}>See all →</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.recCard}>
            <Image source={{ uri: "https://images.unsplash.com/photo-1555881015-2f8db55f4a4b" }} style={styles.recImage} />
            <Text style={styles.recTitle}>Sintra Castle</Text>
            <Text style={styles.recSub}>Lisbon, Portugal • €120/day</Text>
          </View>
          <View style={styles.recCard}>
            <Image source={{ uri: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e" }} style={styles.recImage} />
            <Text style={styles.recTitle}>Arashiyama</Text>
            <Text style={styles.recSub}>Kyoto, Japan</Text>
          </View>
        </ScrollView>

        {activeTrip && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Recent Activity</Text>
            <View style={styles.activityCard}>
              <Text style={styles.activityTitle}>{activeTrip.destination}</Text>
              <Text style={styles.activitySub}>{activeTrip.days} Days • Safe Mode {activeTrip.safeModeOn ? "ON" : "OFF"}</Text>
              <Text style={styles.activityBudget}>
                Budget Progress: {activeTrip.budgetSpent} / {activeTrip.budgetTotal}
              </Text>
            </View>
          </>
        )}
      </ScrollView>

      <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
        <Ionicons name="shield-checkmark" size={20} color="#fff" />
        <Text style={styles.sosText}>SOS</Text>
      </TouchableOpacity>
    </View>
  );
}

 export default HomeScreen
const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 50, paddingBottom: 40 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  greeting: { fontSize: 20, fontWeight: "700" },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f3f7",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: { flex: 1 },
  chipsRow: { marginTop: 12, marginBottom: 20 },
  chip: { backgroundColor: "#eef2ff", borderRadius: 16, paddingHorizontal: 14, paddingVertical: 6, marginRight: 8 },
  chipText: { color: "#4F46E5", fontWeight: "600", fontSize: 13 },
  actionsRow: { flexDirection: "row", gap: 12, marginBottom: 24 },
  actionCard: { flex: 1, backgroundColor: "#f8f8fb", borderRadius: 14, padding: 14, alignItems: "flex-start" },
  actionTitle: { fontWeight: "700", marginTop: 8 },
  actionSub: { fontSize: 11, color: "#888" },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  sectionTitle: { fontWeight: "700", fontSize: 16 },
  seeAll: { color: "#4F46E5", fontSize: 13 },
  recCard: { width: 160, marginRight: 12 },
  recImage: { width: 160, height: 100, borderRadius: 12, marginBottom: 6 },
  recTitle: { fontWeight: "600" },
  recSub: { fontSize: 11, color: "#888" },
  activityCard: { backgroundColor: "#f8f8fb", borderRadius: 14, padding: 16, marginTop: 8 },
  activityTitle: { fontWeight: "700", fontSize: 15 },
  activitySub: { color: "#888", fontSize: 12, marginTop: 4 },
  activityBudget: { marginTop: 8, fontSize: 12, color: "#4F46E5", fontWeight: "600" },
  sosButton: {
    position: "absolute",
    bottom: 90,
    alignSelf: "center",
    backgroundColor: "#EF4444",
    borderRadius: 32,
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#EF4444",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  sosText: { color: "#fff", fontSize: 10, fontWeight: "700" },
});
