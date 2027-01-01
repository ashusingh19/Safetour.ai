import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons/static";
import { useNavigation } from "@react-navigation/native";
import { tripAPI } from "../api/client";

const PlannerScreen = () => {
  const navigation = useNavigation();

  const [trips, setTrips] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadTrips = useCallback(async () => {
    try {
      const res = await tripAPI.list();

      setTrips(res.data?.trips || []);
    } catch (error) {
      console.log(
        "Trip loading error:",
        error.response?.data || error.message
      );
      setTrips([]);
    }
  }, []);

  useEffect(() => {
    loadTrips();
  }, [loadTrips]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTrips();
    setRefreshing(false);
  };

  const openTrip = (tripId) => {
    navigation.navigate("TripDetail", {
      tripId,
    });
  };

  const renderTrip = ({ item }) => (
    <TouchableOpacity
      style={styles.tripCard}
      activeOpacity={0.7}
      onPress={() => openTrip(item._id)}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.tripDest}>
          {item.destination || "Unknown destination"}
        </Text>

        <Text style={styles.tripMeta}>
          {item.days || 0} days
          {item.status ? ` • ${item.status}` : ""}
          {item.safeModeOn ? " • Safe Mode ON" : ""}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#999"
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Trips</Text>

        <TouchableOpacity
          style={styles.newBtn}
          onPress={() => navigation.navigate("PlanTrip")}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={18} color="#fff" />

          <Text style={styles.newBtnText}>
            New Trip
          </Text>
        </TouchableOpacity>
      </View>

      {/* Trips */}
      <FlatList
        data={trips}
        keyExtractor={(item, index) =>
          item?._id?.toString() || index.toString()
        }
        renderItem={renderTrip}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="map-outline"
              size={40}
              color="#ccc"
            />

            <Text style={styles.emptyText}>
              No trips yet. Plan one with AI!
            </Text>

            <TouchableOpacity
              style={styles.planButton}
              onPress={() => navigation.navigate("PlanTrip")}
            >
              <Text style={styles.planButtonText}>
                Plan Your First Trip
              </Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
};

export default PlannerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#fff",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
  },

  newBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#4F46E5",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  newBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },

  tripCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8fb",
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },

  tripDest: {
    fontWeight: "700",
    fontSize: 15,
    color: "#111",
  },

  tripMeta: {
    color: "#888",
    fontSize: 12,
    marginTop: 4,
    textTransform: "capitalize",
  },

  empty: {
    alignItems: "center",
    marginTop: 60,
  },

  emptyText: {
    color: "#999",
    marginTop: 8,
  },

  planButton: {
    marginTop: 16,
    backgroundColor: "#4F46E5",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },

  planButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});