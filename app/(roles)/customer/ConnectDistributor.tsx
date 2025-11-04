// D:\MilkyMustApp\app\(roles)\customer\ConnectDistributor.tsx
import React, { useState } from "react";
import { View } from "react-native";
import { TextInput, Button, Text, useTheme } from "react-native-paper";
import api from "@/services/apiClient";

export default function ConnectDistributor() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const theme = useTheme();

  const handleConnect = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await api.post("/auth/customer/connect-distributor/", { code });
      setMessage("Connected successfully!");
    } catch (err) {
      setMessage("Invalid distributor code or already connected.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 24, backgroundColor: theme.colors.background, flex: 1 }}>
      <TextInput
        label="Distributor Code"
        value={code}
        onChangeText={setCode}
        style={{ marginBottom: 16 }}
      />
      <Button
        mode="contained"
        onPress={handleConnect}
        loading={loading}
        disabled={!code}
      >
        Connect
      </Button>
      {message && <Text style={{ marginTop: 20 }}>{message}</Text>}
    </View>
  );
}
