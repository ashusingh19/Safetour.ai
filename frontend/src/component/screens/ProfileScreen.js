import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons/static';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { authAPI } from '../api/client';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);
  const [safeMode, setSafeMode] = useState(true);

  useEffect(() => {
    authAPI
      .me()
      .then(res => setUser(res.data.user))
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: user?.avatar || 'https://i.pravatar.cc/120' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.name || 'User'}</Text>
        <Text style={styles.email}>{user?.email || ''}</Text>
      </View>

      <View style={styles.row}>
        <Ionicons name="shield-checkmark-outline" size={20} color="#4F46E5" />
        <Text style={styles.rowText}>Safe Mode</Text>
        <Switch
          value={safeMode}
          onValueChange={setSafeMode}
          style={{ marginLeft: 'auto' }}
        />
      </View>

      <TouchableOpacity style={styles.row}>
        <Ionicons name="people-outline" size={20} color="#4F46E5" />
        <Text style={styles.rowText}>Emergency Contacts</Text>
        <Ionicons
          name="chevron-forward"
          size={18}
          color="#999"
          style={{ marginLeft: 'auto' }}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.row}>
        <Ionicons name="card-outline" size={20} color="#4F46E5" />
        <Text style={styles.rowText}>Budget Preferences</Text>
        <Ionicons
          name="chevron-forward"
          size={18}
          color="#999"
          style={{ marginLeft: 'auto' }}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.row}>
        <Ionicons name="settings-outline" size={20} color="#4F46E5" />
        <Text style={styles.rowText}>App Settings</Text>
        <Ionicons
          name="chevron-forward"
          size={18}
          color="#999"
          style={{ marginLeft: 'auto' }}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color="#EF4444" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};
export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  header: { alignItems: 'center', marginBottom: 24 },
  avatar: { width: 90, height: 90, borderRadius: 45, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: '700' },
  email: { color: '#888', fontSize: 13 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#f8f8fb',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  rowText: { fontWeight: '600', fontSize: 14 },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
    padding: 14,
  },
  logoutText: { color: '#EF4444', fontWeight: '700' },
});
