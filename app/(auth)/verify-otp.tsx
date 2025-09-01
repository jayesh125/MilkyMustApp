import { useState } from "react";
import { View, StyleSheet, Alert, Platform, StatusBar } from "react-native";
import { Text, TextInput, Button, useTheme } from "react-native-paper";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useLocalSearchParams, router } from "expo-router";
import { verifyLoginOtp } from "@/services/authService";
import { saveTokens } from "@/utils/tokenStorage";

export default function VerifyOtpScreen() {
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const isDark = theme.dark;

  const handleVerify = async () => {
    if (!code) {
      Alert.alert("Error", "Enter OTP");
      return;
    }

    setLoading(true);
    try {
      const res = await verifyLoginOtp(phone!, code);

      await saveTokens(res.access, res.refresh);

      router.replace({
        pathname: "/(auth)/set-new-password",
        params: { phone },
      });
    } catch (err: any) {
      const msg = err?.response?.data?.error || "Invalid OTP";
      Alert.alert("Error", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.onBackground }]}>
          OTP Verification
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.onBackground }]}>
          OTP sent to {phone}
        </Text>
      </View>

      {/* Scrollable Form */}
      <KeyboardAwareScrollView
        contentContainerStyle={styles.formContainer}
        enableOnAndroid
        extraScrollHeight={Platform.OS === "ios" ? 20 : 40}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          label="Enter OTP"
          mode="outlined"
          keyboardType="number-pad"
          value={code}
          onChangeText={setCode}
          style={styles.input}
        />

        <Button
          mode="contained"
          onPress={handleVerify}
          disabled={loading || !code}
          contentStyle={{ paddingVertical: 10 }}
          style={styles.button}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </Button>
      </KeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: "center", paddingHorizontal: 24, marginBottom: 20, marginTop: 80 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 4, textAlign: "center" },
  subtitle: { fontSize: 16, textAlign: "center" },
  formContainer: { paddingHorizontal: 24, paddingBottom: 40 },
  input: { marginBottom: 16 },
  button: { marginVertical: 16, borderRadius: 8 },
});
