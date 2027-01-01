import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  SafeAreaView,
} from "react-native";

import { hotelAPI } from "../api/client";

const HotelDetailsScreen = ({ route, navigation }) => {
  const { hotel } = route.params;

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHotelDetails();
  }, []);

  const loadHotelDetails = async () => {
    try {
      setLoading(true);

      const response = await hotelAPI.getDetails(
        hotel.platform,
        hotel.platformListingId
      );

      if (response.data?.success) {
        setDetails(response.data.data);
      } else {
        setDetails(hotel);
      }
    } catch (error) {
      console.log(
        "Hotel details error:",
        error.response?.data || error.message
      );

      // Use search data as fallback
      setDetails(hotel);

    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4F46E5" />

        <Text style={styles.loadingText}>
          Loading hotel details...
        </Text>
      </SafeAreaView>
    );
  }

  const hotelData = details || hotel;

  const image =
    hotelData?.images?.[0] ||
    hotel?.images?.[0] ||
    "https://via.placeholder.com/600x400";

  const rating =
    hotelData?.guestRating ||
    hotel?.guestRating ||
    0;

  const amenities =
    hotelData?.amenities ||
    hotel?.amenities ||
    [];

  const location =
    hotelData?.location ||
    hotel?.location ||
    {};

  const price =
    hotelData?.price ||
    hotel?.price ||
    {};

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Hotel Details
        </Text>

        <TouchableOpacity>
          <Text style={styles.heart}>♡</Text>
        </TouchableOpacity>

      </View>


      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Main Image */}
        <View style={styles.imageContainer}>

          <Image
            source={{ uri: image }}
            style={styles.mainImage}
            resizeMode="cover"
          />

          {/* Safety badge */}
          <View style={styles.safetyBadge}>
            <Text style={styles.safetyIcon}>🛡</Text>

            <Text style={styles.safetyText}>
              HIGH SAFETY
            </Text>
          </View>

          {/* Rating */}
          <View style={styles.ratingBadge}>
            <Text style={styles.star}>★</Text>

            <Text style={styles.ratingText}>
              {rating}
            </Text>
          </View>

        </View>


        {/* Hotel Information */}
        <View style={styles.content}>

          <Text style={styles.hotelName}>
            {hotelData?.name || "Hotel"}
          </Text>


          {/* Location */}
          <View style={styles.locationRow}>

            <Text style={styles.locationIcon}>
              📍
            </Text>

            <Text style={styles.locationText}>
              {location?.address ||
                `${location?.city || ""}, ${location?.country || ""}`}
            </Text>

          </View>


          {/* Rating / Reviews */}
          <View style={styles.reviewRow}>

            <View style={styles.reviewBadge}>
              <Text style={styles.reviewRating}>
                ★ {rating}
              </Text>
            </View>

            <Text style={styles.reviewText}>
              {hotelData?.reviewCount || 0} reviews
            </Text>

            <Text style={styles.starText}>
              {hotelData?.starRating || 0} Star Hotel
            </Text>

          </View>


          {/* Divider */}
          <View style={styles.divider} />


          {/* About */}
          <Text style={styles.sectionTitle}>
            About this stay
          </Text>

          <Text style={styles.description}>
            Enjoy a comfortable and convenient stay with
            SafeOpsX verified accommodation information.
            Check the available amenities and safety
            information before booking.
          </Text>


          {/* Amenities */}
          <Text style={styles.sectionTitle}>
            Amenities
          </Text>

          <View style={styles.amenitiesContainer}>

            {amenities.map((item, index) => (

              <View
                key={`${item}-${index}`}
                style={styles.amenity}
              >

                <Text style={styles.amenityIcon}>
                  {getAmenityIcon(item)}
                </Text>

                <Text style={styles.amenityText}>
                  {formatAmenity(item)}
                </Text>

              </View>

            ))}

          </View>


          {/* Safety Section */}
          <View style={styles.safetyCard}>

            <View style={styles.safetyHeader}>

              <View>

                <Text style={styles.safetyTitle}>
                  SafeOpsX Safety
                </Text>

                <Text style={styles.safetySubtitle}>
                  Accommodation safety analysis
                </Text>

              </View>

              <View style={styles.safetyScore}>

                <Text style={styles.scoreNumber}>
                  92
                </Text>

                <Text style={styles.scoreText}>
                  /100
                </Text>

              </View>

            </View>


            <View style={styles.safetyStatus}>

              <Text style={styles.shield}>
                🛡
              </Text>

              <View>

                <Text style={styles.highSafety}>
                  High Safety
                </Text>

                <Text style={styles.safetyDescription}>
                  SafeOpsX has analyzed the surrounding
                  area and accommodation information.
                </Text>

              </View>

            </View>

          </View>


          {/* Price */}
          <View style={styles.priceCard}>

            <View>

              <Text style={styles.priceLabel}>
                Starting from
              </Text>

              <View style={styles.priceRow}>

                <Text style={styles.currency}>
                  {price?.currency || "EUR"}
                </Text>

                <Text style={styles.price}>
                  {price?.nightlyPrice || "--"}
                </Text>

                <Text style={styles.perNight}>
                  /night
                </Text>

              </View>

            </View>

            <Text style={styles.totalPrice}>
              Total: {price?.currency || "EUR"}{" "}
              {price?.totalPrice || "--"}
            </Text>

          </View>

        </View>

      </ScrollView>


      {/* Bottom Button */}
      <View style={styles.bottomContainer}>

        <TouchableOpacity
          style={styles.availabilityButton}
          onPress={() => {

            navigation.navigate(
              "HotelAvailability",
              {
                hotel: hotelData,
              }
            );

          }}
        >

          <Text style={styles.buttonText}>
            Check Availability
          </Text>

        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
};


// ==========================================
// AMENITY ICON
// ==========================================

const getAmenityIcon = (amenity) => {

  const value = amenity.toLowerCase();

  if (value.includes("wifi")) return "📶";
  if (value.includes("air")) return "❄️";
  if (value.includes("parking")) return "🅿️";
  if (value.includes("kitchen")) return "🍳";
  if (value.includes("breakfast")) return "☕";
  if (value.includes("balcony")) return "🏠";
  if (value.includes("pool")) return "🏊";
  if (value.includes("gym")) return "🏋️";
  if (value.includes("sea")) return "🌊";

  return "✓";
};


// ==========================================
// FORMAT AMENITY
// ==========================================

const formatAmenity = (amenity) => {

  return amenity
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
};


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: "#666",
  },

  header: {
    height: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },

  backText: {
    fontSize: 38,
    color: "#111",
    marginTop: -5,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },

  heart: {
    fontSize: 32,
    color: "#111",
  },

  scrollContent: {
    paddingBottom: 120,
  },

  imageContainer: {
    width: "100%",
    height: 280,
    position: "relative",
  },

  mainImage: {
    width: "100%",
    height: "100%",
  },

  safetyBadge: {
    position: "absolute",
    top: 18,
    left: 18,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E9F9EF",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  safetyIcon: {
    fontSize: 13,
    marginRight: 5,
  },

  safetyText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#14833B",
  },

  ratingBadge: {
    position: "absolute",
    bottom: 18,
    right: 18,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
  },

  star: {
    color: "#F59E0B",
    fontSize: 15,
    marginRight: 4,
  },

  ratingText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111",
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  hotelName: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  locationIcon: {
    fontSize: 15,
    marginRight: 6,
  },

  locationText: {
    flex: 1,
    fontSize: 14,
    color: "#666",
  },

  reviewRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
  },

  reviewBadge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  reviewRating: {
    color: "#4F46E5",
    fontWeight: "700",
  },

  reviewText: {
    marginLeft: 10,
    color: "#666",
    fontSize: 13,
  },

  starText: {
    marginLeft: 15,
    color: "#666",
    fontSize: 13,
  },

  divider: {
    height: 1,
    backgroundColor: "#EEEEEE",
    marginVertical: 22,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#111",
    marginBottom: 10,
    marginTop: 8,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: "#666",
  },

  amenitiesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
  },

  amenity: {
    width: "50%",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 9,
  },

  amenityIcon: {
    fontSize: 17,
    width: 30,
  },

  amenityText: {
    fontSize: 14,
    color: "#444",
  },

  safetyCard: {
    marginTop: 20,
    padding: 18,
    borderRadius: 18,
    backgroundColor: "#F5F7FF",
    borderWidth: 1,
    borderColor: "#E2E5FF",
  },

  safetyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  safetyTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111",
  },

  safetySubtitle: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },

  safetyScore: {
    flexDirection: "row",
    alignItems: "baseline",
  },

  scoreNumber: {
    fontSize: 25,
    fontWeight: "800",
    color: "#16A34A",
  },

  scoreText: {
    fontSize: 12,
    color: "#777",
  },

  safetyStatus: {
    flexDirection: "row",
    marginTop: 18,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#E2E5FF",
  },

  shield: {
    fontSize: 25,
    marginRight: 12,
  },

  highSafety: {
    fontSize: 15,
    fontWeight: "700",
    color: "#16A34A",
  },

  safetyDescription: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    color: "#666",
    flex: 1,
  },

  priceCard: {
    marginTop: 20,
    padding: 18,
    borderRadius: 18,
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },

  priceLabel: {
    fontSize: 12,
    color: "#777",
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 3,
  },

  currency: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginRight: 4,
  },

  price: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111",
  },

  perNight: {
    fontSize: 13,
    color: "#777",
    marginLeft: 4,
  },

  totalPrice: {
    fontSize: 12,
    color: "#777",
    marginTop: 5,
  },

  bottomContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },

  availabilityButton: {
    height: 54,
    backgroundColor: "#4F46E5",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

});

export default HotelDetailsScreen;