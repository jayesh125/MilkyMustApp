// D:\MilkyMustApp\app\(roles)\_layout.tsx
import { Stack } from "expo-router";

export default function RolesLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="distributor/DistributorDashboard" />
      <Stack.Screen name="customer/CustomerDashboard" />
      <Stack.Screen name="delivery/DeliveryDashboard" />
    </Stack>
  );
}
