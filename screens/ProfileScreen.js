import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import Colors from '../colors';

export default function ProfileScreen({ navigation }) {
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace('Login');
    } catch (e) {
      Alert.alert('Logout Failed', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>User Profile</Text>

      <View style={styles.profileCard}>
        <Text style={styles.emailLabel}>Email Address</Text>
        <Text style={styles.emailText}>{user ? user.email : 'Not logged in'}</Text>
      </View>

      <View style={styles.menuList}>
        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('OrderHistory')}>
          <Text style={styles.menuIcon}>📦</Text>
          <Text style={styles.menuText}>Order History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('UpdatePassword')}>
          <Text style={styles.menuIcon}>🔒</Text>
          <Text style={styles.menuText}>Update Password</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  header: { fontSize: 24, fontWeight: '800', color: Colors.primary, marginBottom: 16, marginTop: 40 },
  profileCard: {
    backgroundColor: Colors.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 24
  },
  emailLabel: { fontSize: 13, color: '#888', fontWeight: '600', textTransform: 'uppercase' },
  emailText: { fontSize: 18, color: Colors.text, fontWeight: '700', marginTop: 4 },
  menuList: { marginBottom: 30 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border
  },
  menuIcon: { fontSize: 20 },
  menuText: { fontSize: 16, fontWeight: '600', color: Colors.text, marginLeft: 12 },
  logoutBtn: {
    backgroundColor: '#ff4444',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20
  },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: '800' }
});
