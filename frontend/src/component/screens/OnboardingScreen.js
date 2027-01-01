import React, { useRef, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions, Image } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons/static";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    key: "plan",
    icon: "map",
    title: "AI Trip Planning",
    description: "Smart, budget-aware itineraries tailored to your preferences in seconds.",
    step: "Step 1 of 3 • Powered by SafeOpsX AI",
  },
  {
    key: "safety",
    icon: "shield-checkmark",
    title: "Safety Alerts & SOS",
    description: "Real-time high-risk area warnings and one-tap emergency SOS wherever you travel.",
    step: "Step 2 of 3 • Powered by SafeOpsX AI",
  },
  {
    key: "voice",
    icon: "mic",
    title: "Voice Assistant",
    description: "Ask travel questions, build plans, or call for help — entirely hands-free.",
    step: "Step 3 of 3 • Powered by SafeOpsX AI",
  },
];

 const OnboardingScreen = ({ navigation })=> {
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);

  const goNext = () => {
    if (index < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1 });
    } else {
      navigation.replace("Signup");
    }
  };

  return (
    <LinearGradient colors={["#4F46E5", "#C026D3"]} style={styles.container}>
      <TouchableOpacity style={styles.skip} onPress={() => navigation.replace("Login")}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon} size={56} color="#fff" />
            </View>
          </View>
        )}
      />

      <View style={styles.card}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
        <Text style={styles.cardTitle}>{SLIDES[index].title}</Text>
        <Text style={styles.cardDesc}>{SLIDES[index].description}</Text>

        <TouchableOpacity style={styles.cta} onPress={goNext}>
          <Text style={styles.ctaText}>{index === SLIDES.length - 1 ? "Create Account" : "Get Started"}</Text>
          <Ionicons name="arrow-forward" size={18} color="#4F46E5" />
        </TouchableOpacity>

        <Text style={styles.stepText}>{SLIDES[index].step}</Text>
      </View>
    </LinearGradient>
  );
}
export default OnboardingScreen
const styles = StyleSheet.create({
  container: { flex: 1 },
  skip: { position: "absolute", top: 56, right: 24, zIndex: 10 },
  skipText: { color: "rgba(255,255,255,0.85)", fontSize: 15 },
  slide: { alignItems: "center", justifyContent: "flex-end", paddingBottom: 40 },
  iconCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.12)",
    marginHorizontal: 24,
    marginBottom: 40,
    borderRadius: 20,
    padding: 24,
  },
  dots: { flexDirection: "row", marginBottom: 16 },
  dot: { width: 8, height: 4, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.4)", marginRight: 6 },
  dotActive: { width: 20, backgroundColor: "#fff" },
  cardTitle: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 8 },
  cardDesc: { color: "rgba(255,255,255,0.85)", fontSize: 14, lineHeight: 20, marginBottom: 20 },
  cta: {
    backgroundColor: "#fff",
    borderRadius: 24,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { color: "#4F46E5", fontWeight: "700", fontSize: 16, marginRight: 8 },
  stepText: { color: "rgba(255,255,255,0.6)", fontSize: 11, textAlign: "center", marginTop: 12 },
});
