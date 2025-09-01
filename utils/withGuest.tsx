// utils/withGuest.tsx
import React, { useEffect } from "react";
import { useAuthContext } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import { View, ActivityIndicator } from "react-native";

export function withGuest<P extends object>(WrappedComponent: React.ComponentType<P>) {
  return function GuestGuard(props: P) {
    const { user, loading } = useAuthContext();
    const router = useRouter();

    useEffect(() => {
      if (!loading && user) {
        if (user?.profile?.is_complete === false) {
          router.replace("/(auth)/complete-profile");
        } else {
          router.replace("/(tabs)/home");
        }
      }
    }, [loading, user]);

    if (loading) {
      return (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" />
        </View>
      );
    }

    if (user) {
      return null; // redirecting
    }

    return <WrappedComponent {...props} />;
  };
}
