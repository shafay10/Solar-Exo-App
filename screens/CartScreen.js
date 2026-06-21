import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getCart, updateCartQuantity, removeFromCart, checkoutCart } from '../storage';
import Colors from '../colors';

export default function CartScreen({ navigation }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = useCallback(async () => {
    try {
      const data = await getCart();
      setCart(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchCart();
    }, [fetchCart])
  );

  const handleQtyChange = async (id, currentQty, amount) => {
    try {
      const updated = await updateCartQuantity(id, currentQty + amount);
      setCart(updated);
    } catch (e) {
      Alert.alert('Error', 'Could not update quantity');
    }
  };

  const handleRemove = async (id) => {
    try {
      const updated = await removeFromCart(id);
      setCart(updated);
    } catch (e) {
      Alert.alert('Error', 'Could not remove item');
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    Alert.alert(
      'Confirm Purchase',
      'Do you want to complete this order?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: async () => {
            try {
              setLoading(true);
              await checkoutCart();
              Alert.alert('Success 🎉', 'Order placed successfully! You can view it in your Order History.', [
                { text: 'OK', onPress: () => navigation.navigate('Home') }
              ]);
            } catch (e) {
              Alert.alert('Checkout Failed', e.message || 'Something went wrong');
            } finally {
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  const calculateTotal = () => {
    const total = cart.reduce((sum, item) => {
      const priceVal = parseInt(item.price.replace(/[^0-9]/g, ''), 10);
      return sum + (priceVal * item.quantity);
    }, 0);
    return `PKR ${total.toLocaleString()}`;
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.logoLocal} style={styles.logo} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
        
        <View style={styles.quantityRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => handleQtyChange(item.id, item.quantity, -1)}>
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => handleQtyChange(item.id, item.quantity, 1)}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => handleRemove(item.id)}>
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading && cart.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Cart</Text>
      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty.</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.shopBtnText}>Shop Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
          />
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalValue}>{calculateTotal()}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
              <Text style={styles.checkoutBtnText}>Confirm Order & Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background },
  header: { fontSize: 24, fontWeight: '800', color: Colors.primary, marginBottom: 16, marginTop: 40 },
  listContainer: { paddingBottom: 16 },
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  logo: { width: 60, height: 60, borderRadius: 8 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '700', color: Colors.text },
  price: { color: Colors.secondary, fontWeight: '600', marginTop: 2 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: {
    backgroundColor: '#eee',
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center'
  },
  qtyBtnText: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  quantityText: { marginHorizontal: 12, fontSize: 15, fontWeight: '600', color: Colors.text },
  deleteBtn: { padding: 8 },
  deleteText: { fontSize: 18 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#666', marginBottom: 16 },
  shopBtn: { backgroundColor: Colors.primary, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  shopBtnText: { color: '#fff', fontWeight: '700' },
  footer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
    backgroundColor: Colors.background
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  totalLabel: { fontSize: 18, fontWeight: '700', color: Colors.text },
  totalValue: { fontSize: 20, fontWeight: '800', color: Colors.secondary },
  checkoutBtn: { backgroundColor: Colors.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  checkoutBtnText: { color: '#fff', fontWeight: '800', fontSize: 16 }
});
