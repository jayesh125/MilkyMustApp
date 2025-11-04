import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CustomerDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Customer Dashboard</Text>
      <Text>Order milk, check history, and manage subscription here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
});
