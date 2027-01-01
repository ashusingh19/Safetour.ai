import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from "@react-native-vector-icons/ionicons/static";
const SplashScreen = ({ navigation }) => {
  return (
    <LinearGradient colors={['#4F46E5', '#9333EA']} style={styles.container}>
      <View style={styles.iconWrap}>
        <View style={styles.iconBox}>
          <Ionicons name="shield-checkmark" size={48} color="#fff" />
        </View>
      </View>

      <Text style={styles.title}>SafeOpsX</Text>
      <View style={styles.divider} />
      <Text style={styles.subtitle}>Smart Travel. Safe Journey.</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Onboarding')}
      >
        <Text style={styles.buttonText}>Explore Now</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>POWERED BY AI SAFETY</Text>
      <Text style={styles.footerSmall}>v1.0.42-beta • © 2026 SafeOpsX</Text>
    </LinearGradient>
  );
};
export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconWrap: { marginBottom: 24 },
  iconBox: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: '#fff', fontSize: 30, fontWeight: '700' },
  divider: {
    width: 40,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginVertical: 12,
  },
  subtitle: { color: 'rgba(255,255,255,0.85)', fontSize: 15, marginBottom: 40 },
  button: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  footer: {
    position: 'absolute',
    bottom: 48,
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    letterSpacing: 1,
  },
  footerSmall: {
    position: 'absolute',
    bottom: 30,
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
  },
});
