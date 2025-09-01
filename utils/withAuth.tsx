// utils/withAuth.tsx
import React, { useEffect } from "react";
import { useAuthContext } from "@/contexts/AuthContext"; // your context
import { useRouter } from "expo-router";
import { View, ActivityIndicator } from "react-native";

type Options = {
  requireCompleteProfile?: boolean;
};

export function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: Options = {}
) {
  return function AuthGuard(props: P) {
    const { user, loading } = useAuthContext();
    const router = useRouter();

    useEffect(() => {
      if (!loading) {
        if (!user) {
          // not logged in → go to login
          router.replace("/(auth)/login");
        } else if (
          options.requireCompleteProfile &&
          !user?.profile?.is_complete
        ) {
          // logged in but incomplete → go to complete-profile
          router.replace("/(auth)/complete-profile");
        }
      }
    }, [loading, user]);

    if (loading || !user) {
      return (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" />
        </View>
      );
    }

    return <WrappedComponent {...props} />;
  };
}
