import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Text, Button, Divider, useTheme } from "react-native-paper";
import { useAuthContext } from "@/contexts/AuthContext";
import { useAuth } from "@/hooks/useAuth";

export default function HomeContent() {
  const theme = useTheme();
  const { logoutUser } = useAuthContext();
  const { user } = useAuth();

  return (
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.welcome, { color: theme.colors.onBackground }]}>
        Welcome, {user?.profile?.first_name || user?.phone}!
      </Text>

      <Divider style={{ marginVertical: 20 }} />

      <Button
        mode="contained"
        onPress={() => logoutUser()}
        style={styles.button}
        contentStyle={{ paddingVertical: 10 }}
      >
        Logout
      </Button>

      <Button
        mode="outlined"
        onPress={() => logoutUser(true)}
        style={[styles.button, { marginTop: 10 }]}
        contentStyle={{ paddingVertical: 10 }}
      >
        Logout from all devices
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24 },
  welcome: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  button: { borderRadius: 8, marginVertical: 5 },
});
