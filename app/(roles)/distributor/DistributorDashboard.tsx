import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function DistributorDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Distributor Dashboard</Text>
      <Button
        title="View My Customers"
        onPress={() => router.push("/(roles)/distributor/DistributorCustomers")}
      />
      <Button
        title="Order Management"
        onPress={() => router.push("/(roles)/distributor/DistributorOrders")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
});
