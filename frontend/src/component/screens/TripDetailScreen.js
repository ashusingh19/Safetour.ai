import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import { tripAPI } from "../api/client";

const TripDetailScreen = ({ route }) => {
  const { tripId } = route.params;

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrip = async () => {
      try {
        const res = await tripAPI.getById(tripId);

        setTrip(res.data.trip);
      } catch (error) {
        console.log(
          "Trip detail error:",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    loadTrip();
  }, [tripId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!trip) {
    return (
      <View style={styles.center}>
        <Text>Trip not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {trip.destination}
      </Text>

      <Text style={styles.meta}>
        {trip.days} Days
      </Text>

      {trip.itinerary?.map((item, index) => (
        <View
          key={index}
          style={styles.card}
        >
          <Text style={styles.day}>
            Day {item.day}
          </Text>

          <Text style={styles.itemTitle}>
            {item.title}
          </Text>

          <Text style={styles.description}>
            {item.description}
          </Text>

          {item.location && (
            <Text style={styles.location}>
              📍 {item.location}
            </Text>
          )}

          {item.estimatedCost !== undefined && (
            <Text style={styles.cost}>
              Estimated cost: {item.estimatedCost}
            </Text>
          )}
        </View>
      ))}
    </ScrollView>
  );
};

export default TripDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
  },

  meta: {
    color: "#777",
    marginTop: 6,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#f8f8fb",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },

  day: {
    color: "#4F46E5",
    fontWeight: "700",
  },

  itemTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginTop: 5,
  },

  description: {
    color: "#555",
    marginTop: 6,
    lineHeight: 20,
  },

  location: {
    marginTop: 8,
    color: "#666",
  },

  cost: {
    marginTop: 8,
    fontWeight: "600",
  },
});