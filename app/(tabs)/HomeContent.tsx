import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Text, Divider, useTheme } from "react-native-paper";
import { useAuth } from "@/hooks/useAuth";
import DistributorDashboard from "../(roles)/distributor/DistributorDashboard";
import CustomerDashboard from "../(roles)/customer/CustomerDashboard";
import DeliveryDashboard from "../(roles)/delivery/DeliveryDashboard";

export default function HomeContent() {
  const theme = useTheme();
  const { user } = useAuth();

  if (!user) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        <Text>Please log in.</Text>
      </View>
    );
  }

  const role = user?.role?.toUpperCase();

  const renderDashboard = () => {
    switch (role) {
      case "DISTRIBUTOR":
        return <DistributorDashboard />;
      case "CUSTOMER":
        return <CustomerDashboard />;
      case "DELIVERY":
        return <DeliveryDashboard />;
      default:
        return <Text>Unknown role: {role}</Text>;
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Text style={[styles.welcome, { color: theme.colors.onBackground }]}>
        Welcome, {user?.profile?.first_name || user?.phone}!
      </Text>
      {user?.role && (
        <Text style={{ color: theme.colors.onBackground, textAlign: "center" }}>
          Role: {user?.role}
        </Text>
      )}
      <Divider style={{ marginVertical: 20 }} />

      {/* Role-specific dashboard */}
      {renderDashboard()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24 },
  welcome: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
