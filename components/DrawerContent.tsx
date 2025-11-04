// D:\MilkyMustApp\components\DrawerContent.tsx
import React, { useContext } from "react";
import { View, StyleSheet } from "react-native";
import { Text, Switch, Divider, Button, useTheme, Avatar } from "react-native-paper";
import { ThemeContext } from "@/app/_layout";
import { useAuthContext } from "@/contexts/AuthContext";
import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";

export default function DrawerContent() {
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const theme = useTheme();
  const { logoutUser } = useAuthContext();
  const { user } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* User Info */}
      <View style={styles.userInfo}>
        <Avatar.Text size={64} label={user?.profile?.first_name?.[0] || "U"} />
        <Text style={[styles.userName, { color: theme.colors.onBackground }]}>
          {user?.profile?.first_name || user?.phone}
        </Text>
        <Text style={{ color: theme.colors.onBackground, marginTop: 4 }}>
          {"email" in (user?.profile ?? {}) ? (user?.profile as any).email : "No email"}
        </Text>
      </View>

      <Divider style={{ marginVertical: 10 }} />

      {/* Theme Toggle */}
      <View style={styles.row}>
        <Text style={{ color: theme.colors.onBackground, fontSize: 16 }}>
          {isDark ? "Dark Mode" : "Light Mode"}
        </Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>

      <Divider style={{ marginVertical: 10 }} />

      {/* Profile Button */}
      <Button
        mode="text"
        onPress={() => router.push("/(tabs)/home")}
        style={styles.button}
      >
        Home
      </Button>

      {/* Logout Buttons */}
      <Button
        mode="contained"
        onPress={() => logoutUser()}
        style={styles.button}
        contentStyle={{ paddingVertical: 10 }}
      >
        Logout
      </Button>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  userInfo: { alignItems: "center", marginBottom: 20 },
  userName: { fontSize: 20, fontWeight: "bold", marginTop: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  button: { marginVertical: 5, borderRadius: 8 },
});
