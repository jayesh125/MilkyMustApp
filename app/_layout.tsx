import { useState, createContext, useEffect, useMemo } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PaperProvider } from "react-native-paper";
import { lightTheme, darkTheme } from "../theme";
import { Stack } from "expo-router";
import { AuthProvider, useAuthContext } from "../contexts/AuthContext";
import { View, ActivityIndicator } from "react-native";

// TypeScript typing for ThemeContext
type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
});

function RootNavigator() {
  const { user, loading } = useAuthContext();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {user ? <Stack.Screen name="(tabs)" /> : <Stack.Screen name="(auth)" />}
    </Stack>
  );
}

export default function RootLayout() {
  const [isDark, setIsDark] = useState(false);
  const [loadingTheme, setLoadingTheme] = useState(true);

  // Load saved theme from AsyncStorage
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const storedTheme = await AsyncStorage.getItem("@theme_mode");
        if (storedTheme === "dark") setIsDark(true);
        else setIsDark(false); // default light
      } catch (err) {
        console.log("Failed to load theme:", err);
      } finally {
        setLoadingTheme(false);
      }
    };
    loadTheme();
  }, []);

  // Toggle theme and save to storage
  const toggleTheme = async () => {
    try {
      setIsDark((prev) => {
        const newValue = !prev;
        AsyncStorage.setItem("@theme_mode", newValue ? "dark" : "light");
        return newValue;
      });
    } catch (err) {
      console.log("Failed to save theme:", err);
    }
  };

  const theme = useMemo(() => (isDark ? darkTheme : lightTheme), [isDark]);

  if (loadingTheme) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <PaperProvider theme={theme}>
        <AuthProvider>
          <RootNavigator />
        </AuthProvider>
      </PaperProvider>
    </ThemeContext.Provider>
  );
}
