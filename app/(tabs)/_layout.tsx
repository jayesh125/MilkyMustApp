// MilkyMustApp\app\(tabs)\_layout.tsx
import { Tabs } from "expo-router";
import { Stack } from "expo-router";


export default function TabLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="home" options={{ headerShown: false, title: "Home" }} />
    </Stack>
  );
}

