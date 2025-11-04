import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { Text, Card } from "react-native-paper";

const mockOrders = [
  { id: 1, date: "2025-10-28", customer: "Ramesh Patil", quantity: 2, status: "Delivered" },
  { id: 2, date: "2025-10-29", customer: "Suresh Deshmukh", quantity: 1.5, status: "Pending" },
];

export default function DistributorOrders() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Recent Deliveries</Text>
      <FlatList
        data={mockOrders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Title
              title={`${item.customer} (${item.quantity}L)`}
              subtitle={`${item.date} • ${item.status}`}
            />
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: { marginVertical: 5 },
});
