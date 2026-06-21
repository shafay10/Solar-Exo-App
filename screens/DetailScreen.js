import React, { useState } from 'react';
import { ScrollView, Image, Text, View, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import Colors from '../colors';
import { addToCart } from '../storage';

export default function DetailScreen({ route }) {
  const { item } = route.params;
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      await addToCart(item);
      Alert.alert('Success 🎉', `${item.name} added to cart!`);
    } catch (e) {
      Alert.alert('Error', 'Failed to add item to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{padding:16, backgroundColor: Colors.background}}>
      <Image source={{uri: item.image}} style={styles.image} />
      <View style={styles.card}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.desc}>{item.desc}</Text>

        <TouchableOpacity 
          style={styles.btn} 
          onPress={handleAddToCart}
          disabled={adding}
        >
          {adding ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Add to Cart 🛒</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: { width:'100%', height:260, borderRadius:12, marginBottom:12 },
  card: { backgroundColor: Colors.card, padding:16, borderRadius:12, elevation:3 },
  title: { fontSize:20, fontWeight:'800', color: Colors.primary },
  price: { marginTop:8, fontSize:18, fontWeight:'800', color: Colors.secondary },
  desc: { marginTop:12, color:'#666', marginBottom: 20 },
  btn: { backgroundColor: Colors.primary, padding: 14, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16 }
});