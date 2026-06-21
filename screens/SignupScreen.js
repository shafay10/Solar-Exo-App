import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import Colors from '../colors';

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (!email.trim() || !password) return alert('Enter both email and password.');
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      alert('Account created!');
      navigation.replace('Home');
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <Image source={require('../assets/splash.png')} style={styles.banner} resizeMode="contain" />
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join Solar Shop</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <TextInput value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholder="you@example.com" style={styles.input} />
        <Text style={styles.label}>Password</Text>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" style={styles.input} />

        <TouchableOpacity style={styles.primaryBtn} onPress={handleSignup}><Text style={styles.primaryText}>Sign Up</Text></TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{marginTop:12}}><Text style={styles.link}>Already have an account? Login</Text></TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: Colors.background, alignItems:'center', justifyContent:'center', padding:20 },
  banner: { width: 260, height: 120, marginBottom: 8 },
  title: { fontSize:26, fontWeight:'800', color: Colors.primary },
  subtitle: { color:'#666', marginBottom:12 },
  form: { width:'100%', marginTop: 8 },
  label: { color: Colors.text, fontWeight:'600', marginBottom:6 },
  input: { backgroundColor: Colors.card, borderWidth:1, borderColor: Colors.border, padding:12, borderRadius:12, marginBottom:12, color: Colors.text },
  primaryBtn: { backgroundColor: Colors.secondary, padding:14, borderRadius:12, alignItems:'center', marginTop:6 },
  primaryText: { color:'#fff', fontWeight:'800' },
  link: { color: Colors.primary, fontWeight:'700', textAlign:'center' }
});