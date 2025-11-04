import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { View, Text } from "react-native";

export function withRole(Component: React.ComponentType, allowedRoles: string[]) {
  return function RoleProtected() {
    const { user } = useAuth();
    if (!user || !allowedRoles.includes(user.role?.toUpperCase())) {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text>You don’t have permission to access this page.</Text>
        </View>
      );
    }
    return <Component />;
  };
}
