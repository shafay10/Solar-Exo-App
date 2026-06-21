import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { updatePassword } from 'firebase/auth';
import { auth } from '../firebase';
import Colors from '../colors';

export default function UpdatePasswordScreen({ navigation }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    if (!newPassword || !confirmPassword) {
      return Alert.alert('Validation Error', 'Please fill in both fields.');
    }
    if (newPassword.length < 6) {
      return Alert.alert('Validation Error', 'Password must be at least 6 characters.');
    }
    if (newPassword !== confirmPassword) {
      return Alert.alert('Validation Error', 'Passwords do not match.');
    }

    setLoading(true);
    try {
      const user = auth.currentUser;
      if (user) {
        await updatePassword(user, newPassword);
        Alert.alert('Success 🎉', 'Password updated successfully!', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      } else {
        Alert.alert('Error', 'User not found.');
      }
    } catch (e) {
      if (e.code === 'auth/requires-recent-login') {
        Alert.alert(
          'Re-authentication Required',
          'For security reasons, updating your password requires a recent login. Please log out, log back in, and try again.'
        );
      } else {
        Alert.alert('Error', e.message || 'Failed to update password');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Update Password</Text>
      <Text style={styles.description}>
        Enter a new secure password. Must be at least 6 characters.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>New Password</Text>
        <TextInput
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry
          placeholder="••••••••"
          style={styles.input}
        />

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          placeholder="••••••••"
          style={styles.input}
        />

        <TouchableOpacity style={styles.btn} onPress={handleUpdate} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Change Password</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  header: { fontSize: 24, fontWeight: '800', color: Colors.primary, marginBottom: 8, marginTop: 40 },
  description: { fontSize: 14, color: '#666', marginBottom: 20 },
  form: { width: '100%' },
  label: { color: Colors.text, fontWeight: '600', marginBottom: 6 },
  input: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    color: Colors.text
  },
  btn: { backgroundColor: Colors.primary, padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16 }
});
