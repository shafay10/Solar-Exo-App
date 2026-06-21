import React, { useLayoutEffect } from 'react';
import { View, FlatList, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { auth } from '../firebase';
import Colors from '../colors';
import products from '../mockData';

export default function HomeScreen({ navigation }) {
  const user = auth.currentUser;

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'Solar Shop',
      headerStyle: { backgroundColor: Colors.primary },
      headerTintColor: '#fff',
      headerRight: () => (
        <View style={{ flexDirection: 'row', marginRight: 8 }}>
          <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={{ marginRight: 16 }}>
            <Text style={{ fontSize: 20 }}>🛒</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Text style={{ fontSize: 20 }}>👤</Text>
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, user]);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Detail', { item })}>
      <Image source={item.logoLocal} style={styles.logo} />
      <View style={{flex:1, marginLeft:12}}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{item.desc}</Text>
      </View>
      <Text style={styles.price}>{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList data={products} keyExtractor={p => p.id} renderItem={renderItem} contentContainerStyle={{padding:16}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: Colors.background },
  card: { backgroundColor: Colors.card, borderRadius:12, padding:12, marginBottom:12, flexDirection:'row', alignItems:'center', elevation:3, shadowColor:'#000', shadowOpacity:0.08, shadowRadius:8 },
  logo: { width:64, height:64, borderRadius:8 },
  name: { fontSize:16, fontWeight:'800', color: Colors.primary },
  desc: { color:'#666', marginTop:4 },
  price: { fontSize:16, fontWeight:'800', color: Colors.secondary }
});