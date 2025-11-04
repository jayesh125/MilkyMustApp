import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { Text, Card, Button } from "react-native-paper";

const mockCustomers = [
  { id: 1, name: "Ramesh Patil", type: "Daily", liters: 2 },
  { id: 2, name: "Suresh Deshmukh", type: "Monthly", liters: 1.5 },
  { id: 3, name: "Meena Joshi", type: "Irregular", liters: 3 },
];

export default function DistributorCustomers() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Customers</Text>
      <FlatList
        data={mockCustomers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Title title={item.name} subtitle={`${item.type} | ${item.liters} L/day`} />
          </Card>
        )}
      />
      <Button mode="contained" style={styles.addButton}>
        + Add Customer
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: { marginVertical: 5 },
  addButton: { marginTop: 15 },
});
