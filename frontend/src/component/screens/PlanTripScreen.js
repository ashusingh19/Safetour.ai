import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { tripAPI, weatherAPI } from "../api/client";

const PlanTripScreen = ({ navigation }) => {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("3");
  const [budgetTotal, setBudgetTotal] = useState("500");
  const [travelStyle, setTravelStyle] = useState("balanced");

  const [loading, setLoading] = useState(false);
  const [trip, setTrip] = useState(null);

  // Weather states
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const handlePlan = async () => {
  const cleanDestination = destination.trim();
  const numberOfDays = Number(days);
  const totalBudget = Number(budgetTotal);

  // Validation
  if (!cleanDestination) {
    Alert.alert(
      "Missing destination",
      "Please enter your destination."
    );
    return;
  }

  if (!numberOfDays || numberOfDays < 1) {
    Alert.alert(
      "Invalid days",
      "Trip duration must be at least 1 day."
    );
    return;
  }

  if (!totalBudget || totalBudget <= 0) {
    Alert.alert(
      "Invalid budget",
      "Please enter a valid budget."
    );
    return;
  }

  setLoading(true);
  setTrip(null);
  setWeather(null);

  try {
    // 1. FETCH WEATHER

    try {
      setWeatherLoading(true);

      const weatherResponse = await weatherAPI.getWeather(
        cleanDestination
      );

      console.log(
        "Weather Response:",
        weatherResponse.data
      );

      if (weatherResponse.data?.success) {
        setWeather(weatherResponse.data.data);
      }
    } catch (weatherError) {
      console.log(
        "Weather unavailable:",
        weatherError.response?.data ||
          weatherError.message
      );

      // Weather failure should NOT stop trip generation
    } finally {
      setWeatherLoading(false);
    }

    // 2. GENERATE AI ITINERARY

    const response = await tripAPI.planWithAI({
      destination: cleanDestination,
      days: numberOfDays,
      budgetTotal: totalBudget,
      travelStyle,
    });

    console.log(
      "AI Trip Response:",
      response.data
    );

    const generatedTrip = response.data?.trip;

    if (!generatedTrip) {
      throw new Error(
        "Trip was not returned by the server."
      );
    }

    setTrip(generatedTrip);

  } catch (error) {
    console.log(
      "Generate Trip Error:",
      error.response?.data ||
        error.message
    );

    Alert.alert(
      "Itinerary Generation Failed",
      error.response?.data?.message ||
        error.message ||
        "Could not generate itinerary."
    );
  } finally {
    setLoading(false);
  }
};

  // Weather icon
  const getWeatherIcon = (weatherType) => {
    switch (weatherType) {
      case "Clear":
        return "☀️";

      case "Clouds":
        return "☁️";

      case "Rain":
        return "🌧️";

      case "Drizzle":
        return "🌦️";

      case "Thunderstorm":
        return "⛈️";

      case "Snow":
        return "❄️";

      case "Mist":
      case "Fog":
      case "Haze":
        return "🌫️";

      default:
        return "🌤️";
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>AI Trip Planning</Text>

      {/* Destination */}
      <Text style={styles.label}>Destination</Text>

      <TextInput
        style={styles.input}
        value={destination}
        onChangeText={setDestination}
        placeholder="e.g. Varanasi, India"
        placeholderTextColor="#999"
        autoCapitalize="words"
      />

      {/* Days */}
      <Text style={styles.label}>Number of Days</Text>

      <TextInput
        style={styles.input}
        value={days}
        onChangeText={setDays}
        keyboardType="number-pad"
        placeholder="3"
        placeholderTextColor="#999"
      />

      {/* Budget */}
      <Text style={styles.label}>Total Budget</Text>

      <TextInput
        style={styles.input}
        value={budgetTotal}
        onChangeText={setBudgetTotal}
        keyboardType="number-pad"
        placeholder="500"
        placeholderTextColor="#999"
      />

      {/* Travel Style */}
      <Text style={styles.label}>Travel Style</Text>

      <View style={styles.styleContainer}>
        {["budget", "balanced", "luxury"].map((style) => (
          <TouchableOpacity
            key={style}
            style={[
              styles.styleButton,
              travelStyle === style &&
                styles.styleButtonActive,
            ]}
            onPress={() => setTravelStyle(style)}
          >
            <Text
              style={[
                styles.styleText,
                travelStyle === style &&
                  styles.styleTextActive,
              ]}
            >
              {style.charAt(0).toUpperCase() + style.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Generate */}
      <TouchableOpacity
        style={[
          styles.button,
          loading && styles.buttonDisabled,
        ]}
        onPress={handlePlan}
        disabled={loading}
      >
        {loading ? (
          <>
            <ActivityIndicator color="#fff" />

            <Text style={styles.loadingText}>
              Generating trip...
            </Text>
          </>
        ) : (
          <Text style={styles.buttonText}>
            Generate Itinerary
          </Text>
        )}
      </TouchableOpacity>

      {/* Weather Loading */}
      {weatherLoading && (
        <View style={styles.weatherLoadingCard}>
          <ActivityIndicator size="small" color="#4F46E5" />

          <Text style={styles.weatherLoadingText}>
            Checking destination weather...
          </Text>
        </View>
      )}

      {/* Weather Card */}
      {weather && (
        <View style={styles.weatherCard}>
          <View style={styles.weatherHeader}>
            <View>
              <Text style={styles.weatherTitle}>
                Weather in {weather.city}
              </Text>

              <Text style={styles.countryText}>
                {weather.country}
              </Text>
            </View>

            <Text style={styles.weatherIcon}>
              {getWeatherIcon(weather.weather)}
            </Text>
          </View>

          <View style={styles.temperatureContainer}>
            <Text style={styles.temperature}>
              {Math.round(weather.temperature)}°C
            </Text>

            <Text style={styles.description}>
              {weather.description}
            </Text>
          </View>

          <View style={styles.weatherDivider} />

          <View style={styles.weatherRow}>
            <View>
              <Text style={styles.weatherLabel}>
                Feels Like
              </Text>

              <Text style={styles.weatherValue}>
                {Math.round(weather.feelsLike)}°C
              </Text>
            </View>

            <View>
              <Text style={styles.weatherLabel}>
                Humidity
              </Text>

              <Text style={styles.weatherValue}>
                {weather.humidity}%
              </Text>
            </View>
          </View>

          <View style={styles.weatherRow}>
            <View>
              <Text style={styles.weatherLabel}>
                Wind
              </Text>

              <Text style={styles.weatherValue}>
                {weather.windSpeed} m/s
              </Text>
            </View>

            <View>
              <Text style={styles.weatherLabel}>
                Visibility
              </Text>

              <Text style={styles.weatherValue}>
                {weather.visibility
                  ? `${(
                      weather.visibility / 1000
                    ).toFixed(1)} km`
                  : "N/A"}
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Result */}
      {trip && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>
            {trip.destination}
          </Text>

          <Text style={styles.resultMeta}>
            {trip.days || numberOfDays} days
          </Text>

          {Array.isArray(trip.itinerary) &&
          trip.itinerary.length > 0 ? (
            trip.itinerary.map((item, index) => (
              <View
                key={item._id || index}
                style={styles.dayCard}
              >
                <Text style={styles.dayTitle}>
                  Day {item.day || index + 1}
                  {item.title
                    ? `: ${item.title}`
                    : ""}
                </Text>

                {item.description && (
                  <Text style={styles.dayDesc}>
                    {item.description}
                  </Text>
                )}

                {(item.estimatedCost !== undefined ||
                  item.location) && (
                  <Text style={styles.dayCost}>
                    {item.estimatedCost !== undefined
                      ? `~${item.estimatedCost}`
                      : ""}

                    {item.location
                      ? ` • ${item.location}`
                      : ""}
                  </Text>
                )}
              </View>
            ))
          ) : (
            <Text style={styles.noItinerary}>
              The trip was created, but no itinerary
              details were returned.
            </Text>
          )}

          {/* Open trip details */}
          {trip._id && (
            <TouchableOpacity
              style={styles.viewTripButton}
              onPress={() =>
                navigation.navigate("TripDetail", {
                  tripId: trip._id,
                })
              }
            >
              <Text style={styles.viewTripText}>
                View Full Trip
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
};

export default PlanTripScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
    color: "#111",
  },

  label: {
    fontSize: 12,
    color: "#888",
    marginBottom: 6,
    marginTop: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#e2e2e8",
    borderRadius: 12,
    padding: 12,
    color: "#111",
    backgroundColor: "#fff",
  },

  styleContainer: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },

  styleButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: "center",
    backgroundColor: "#fff",
  },

  styleButtonActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },

  styleText: {
    color: "#555",
    fontWeight: "600",
    fontSize: 12,
  },

  styleTextActive: {
    color: "#fff",
  },

  button: {
    backgroundColor: "#4F46E5",
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
    flexDirection: "row",
    gap: 10,
  },

  buttonDisabled: {
    opacity: 0.7,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },

  loadingText: {
    color: "#fff",
    fontWeight: "600",
  },

  // -------------------------
  // WEATHER
  // -------------------------

  weatherLoadingCard: {
    marginTop: 18,
    padding: 14,
    borderRadius: 14,
    backgroundColor: "#F5F7FF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  weatherLoadingText: {
    color: "#4F46E5",
    fontWeight: "600",
  },

  weatherCard: {
    marginTop: 20,
    padding: 18,
    borderRadius: 18,
    backgroundColor: "#EEF2FF",
  },

  weatherHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  weatherTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  countryText: {
    color: "#6B7280",
    marginTop: 3,
  },

  weatherIcon: {
    fontSize: 42,
  },

  temperatureContainer: {
    marginTop: 14,
  },

  temperature: {
    fontSize: 42,
    fontWeight: "800",
    color: "#111827",
  },

  description: {
    fontSize: 14,
    color: "#4B5563",
    textTransform: "capitalize",
    marginTop: 2,
  },

  weatherDivider: {
    height: 1,
    backgroundColor: "#D8DDF0",
    marginVertical: 16,
  },

  weatherRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  weatherLabel: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 3,
  },

  weatherValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },

  // -------------------------
  // TRIP RESULT
  // -------------------------

  resultContainer: {
    marginTop: 28,
  },

  resultTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
  },

  resultMeta: {
    color: "#777",
    marginTop: 4,
    marginBottom: 14,
  },

  dayCard: {
    backgroundColor: "#f8f8fb",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },

  dayTitle: {
    fontWeight: "700",
    marginBottom: 4,
    color: "#111",
  },

  dayDesc: {
    color: "#555",
    fontSize: 13,
    marginBottom: 6,
    lineHeight: 19,
  },

  dayCost: {
    color: "#4F46E5",
    fontSize: 12,
    fontWeight: "600",
  },

  noItinerary: {
    color: "#888",
    marginTop: 10,
  },

  viewTripButton: {
    backgroundColor: "#111827",
    borderRadius: 22,
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 10,
  },

  viewTripText: {
    color: "#fff",
    fontWeight: "700",
  },
});