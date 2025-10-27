// app\(auth)\set-new-password.tsx

import { useState } from "react";
import { View, StyleSheet, Platform, StatusBar } from "react-native";
import { Text, TextInput, Button, useTheme, Snackbar } from "react-native-paper";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { router } from "expo-router";
import { setPassword as setPasswordService } from "@/services/authService";

export default function SetNewPasswordScreen() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [loading, setLoading] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const theme = useTheme();
  const isDark = theme.dark;

  // Validate fields
  const validateFields = () => {
    const newErrors: typeof errors = {};
    if (!password) newErrors.password = "Password is required";
    if (!confirmPassword) newErrors.confirmPassword = "Confirm password is required";
    if (password && confirmPassword && password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Save password
  const handleSave = async () => {
    if (!validateFields()) return;

    setLoading(true);
    try {
      await setPasswordService(password);

      // Show success snackbar
      setSnackbarVisible(true);

      // Navigate after short delay so user sees snackbar
      setTimeout(() => router.replace("/(tabs)/home"), 500);
    } catch (err: any) {
      const msg = err.response?.data?.error || "Failed to set password";
      setErrors({ password: msg });
    } finally {
      setLoading(false);
    }
  };

  // Skip password setup
  const handleSkip = () => {
    router.replace("/(tabs)/home");
  };

  // Form is valid if passwords exist and match
  const isFormValid = password && confirmPassword && password === confirmPassword;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.onBackground }]}>
          Set New Password
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.onBackground }]}>
          You can set a password for easier logins, or skip for now.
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
          label="Password"
          mode="outlined"
          secureTextEntry
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setErrors((prev) => ({
              ...prev,
              password: !text ? "Password is required" : undefined,
              confirmPassword:
                confirmPassword && text !== confirmPassword ? "Passwords do not match" : undefined,
            }));
          }}
          error={!!errors.password}
          style={styles.input}
        />

        <TextInput
          label="Confirm Password"
          mode="outlined"
          secureTextEntry
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            setErrors((prev) => ({
              ...prev,
              confirmPassword:
                password && text !== password ? "Passwords do not match" : undefined,
            }));
          }}
          error={!!errors.confirmPassword}
          style={styles.input}
        />

        <Button
          mode="contained"
          onPress={handleSave}
          disabled={!isFormValid || loading}
          contentStyle={{ paddingVertical: 10 }}
          style={styles.button}
        >
          {loading ? "Saving..." : "Save Password"}
        </Button>

        <Button mode="text" onPress={handleSkip} style={{ marginTop: 10 }}>
          Skip for now →
        </Button>
      </KeyboardAwareScrollView>

      {/* Success Snackbar */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={1500}
      >
        Password updated successfully!
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, marginTop: StatusBar.currentHeight || 0 },
  header: { alignItems: "center", paddingHorizontal: 24, marginBottom: 20, marginTop: 80 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 4, textAlign: "center" },
  subtitle: { fontSize: 16, textAlign: "center", marginBottom: 10 },
  formContainer: { paddingHorizontal: 24, paddingBottom: 40 },
  input: { marginBottom: 16 },
  button: { marginVertical: 16, borderRadius: 8 },
});
