// MilkyMustApp\app\(auth)\_layout.tsx
import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" options={{ headerShown: false, title: "Login" }} />

      <Stack.Screen name="register" options={{ headerShown: false, title: "Register" }} />
      <Stack.Screen
        name="complete-profile"
        options={{ headerShown: false, title: "Complete Profile" }}
      />
      <Stack.Screen name="verify-otp" options={{ headerShown: false, title: "Verify OTP" }} />
      <Stack.Screen
        name="set-new-password"
        options={{ headerShown: false, title: "Set New Password" }}
      />
    </Stack>
  );
}
