import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import Colors from '../colors';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !password) return alert('Enter both email and password.');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigation.replace('Home');
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <Image source={require('../assets/splash.png')} style={styles.banner} resizeMode="contain" />
      <Text style={styles.title}>Solar Shop</Text>
      <Text style={styles.subtitle}>Buy quality solar products online</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <TextInput value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholder="you@example.com" style={styles.input} />
        <Text style={styles.label}>Password</Text>
        <TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" style={styles.input} />

        <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}><Text style={styles.primaryText}>Login</Text></TouchableOpacity>

        <View style={styles.bottomRow}>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}><Text style={styles.link}>Create account</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => alert('Open password reset flow from Firebase console')}><Text style={styles.link}>Forgot?</Text></TouchableOpacity>
        </View>

        <Text style={styles.or}>— or continue with —</Text>
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}><Image source={require('../assets/google.png')} style={styles.socialIcon} /></TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}><Image source={require('../assets/facebook.png')} style={styles.socialIcon} /></TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: Colors.background, alignItems:'center', justifyContent:'center', padding:20 },
  banner: { width: 260, height: 120, marginBottom: 8 },
  title: { fontSize:28, fontWeight:'800', color: Colors.primary },
  subtitle: { color:'#666', marginBottom:12 },
  form: { width:'100%', marginTop: 8 },
  label: { color: Colors.text, fontWeight:'600', marginBottom:6 },
  input: { backgroundColor: Colors.card, borderWidth:1, borderColor: Colors.border, padding:12, borderRadius:12, marginBottom:12, color: Colors.text },
  primaryBtn: { backgroundColor: Colors.primary, padding:14, borderRadius:12, alignItems:'center', marginTop:6 },
  primaryText: { color:'#fff', fontWeight:'800' },
  bottomRow: { flexDirection:'row', justifyContent:'space-between', marginTop:12 },
  link: { color: Colors.secondary, fontWeight:'700' },
  or: { textAlign:'center', marginTop:14, color:'#888' },
  socialRow: { flexDirection:'row', justifyContent:'center', marginTop:10 },
  socialBtn: { backgroundColor: Colors.card, padding:8, borderRadius:10, marginHorizontal:8, borderWidth:1, borderColor: Colors.border },
  socialIcon: { width:36, height:36 }
});