// app/index.tsx
import { Redirect } from "expo-router";
import { useAuth } from "../hooks/useAuth";

export default function Index() {
  const { user } = useAuth();

  // If user exists → go to tabs/home
  if (user) {
    return <Redirect href="/(tabs)/home" />;
  }

  // If no user → go to register (auth flow)
  return <Redirect href="/(auth)/register" />;
}
