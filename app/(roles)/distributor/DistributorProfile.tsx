import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Button } from "react-native-paper";
import { useAuth } from "@/hooks/useAuth";

export default function DistributorProfile() {
  const { user, logoutUser } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text>Name: {user?.profile?.full_name}</Text>
      <Text>Phone: {user?.phone}</Text>
      <Text>Farm: {user?.distributor_info?.farm_name}</Text>

      <Button mode="contained" style={{ marginTop: 20 }} onPress={() => logoutUser()}>
        Logout
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
});
