// D:\MilkyMustApp\app\(tabs)\home.tsx
import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { withAuth } from "@/utils/withAuth";
import HomeScreenContent from "@/app/(tabs)/HomeContent";
import DrawerContent from "@/components/DrawerContent";
import { useTheme } from "react-native-paper";

const Drawer = createDrawerNavigator();

function HomeScreen() {
  const theme = useTheme(); // <-- get paper theme

  return (
    <Drawer.Navigator
      drawerContent={() => <DrawerContent />}
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: theme.colors.background },
        headerTintColor: theme.colors.onBackground,
        drawerStyle: { backgroundColor: theme.colors.background },
        drawerActiveTintColor: theme.colors.primary,
        drawerInactiveTintColor: theme.colors.onBackground,
      }}
    >
      <Drawer.Screen
        name="HomeContent"
        component={HomeScreenContent}
        options={{ title: "Home" }}
      />
    </Drawer.Navigator>
  );
}

export default withAuth(HomeScreen, { requireCompleteProfile: true });
