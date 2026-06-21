import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getOrders } from '../storage';
import Colors from '../colors';

export default function OrderHistoryScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchOrders();
    }, [fetchOrders])
  );

  const renderOrderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.orderId}>ORDER: #{item.id}</Text>
          <Text style={styles.orderDate}>{item.date}</Text>
        </View>
        <Text style={styles.orderTotal}>{item.total}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.itemsList}>
        {item.items.map((prod, idx) => (
          <View key={`${prod.id}-${idx}`} style={styles.itemRow}>
            <Text style={styles.itemName}>• {prod.name}</Text>
            <Text style={styles.itemQty}>x{prod.quantity}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Order History</Text>
      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>You haven't placed any orders yet.</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => item.id}
          renderItem={renderOrderItem}
          contentContainerStyle={styles.listContainer}
        />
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
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: { fontSize: 14, fontWeight: '800', color: Colors.primary },
  orderDate: { fontSize: 12, color: '#888', marginTop: 2 },
  orderTotal: { fontSize: 16, fontWeight: '800', color: Colors.secondary },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 12 },
  itemsList: { marginTop: 4 },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  itemName: { fontSize: 14, color: Colors.text, fontWeight: '500' },
  itemQty: { fontSize: 14, color: '#666', fontWeight: '700' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#666' }
});
