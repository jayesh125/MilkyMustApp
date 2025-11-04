import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";

export default function DistributorReports() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Reports & Analytics</Text>
      <Text>Coming soon...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
});
