import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function DeliveryDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Delivery Dashboard</Text>
      <Text>View your assigned deliveries and status here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
});
