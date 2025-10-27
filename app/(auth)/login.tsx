// MilkyMustApp\app\(auth)\login.tsx
import { useState } from "react";
import { StyleSheet, Alert, Platform, StatusBar, View } from "react-native";
import {
  Text,
  TextInput,
  Button,
  useTheme,
} from "react-native-paper";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { phonePasswordLogin, sendLoginOtp } from "@/services/authService";
import { router } from "expo-router";
import { withGuest } from "@/utils/withGuest";
import { saveTokens, saveUser } from "@/utils/tokenStorage";
import { useAuthContext } from "@/contexts/AuthContext";

function LoginScreen() {
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const { setUser } = useAuthContext();
  const theme = useTheme();

  const isDark = theme.dark;

  const handleLogin = async () => {
    try {
      setError("");
      const res = await phonePasswordLogin(phone, password);

      await saveTokens(res.access, res.refresh);
      await saveUser(res.user);
      setUser(res.user);

      router.replace("/(tabs)/home");
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.error || err.message || "Something went wrong";

      if (errorMsg === "User not registered") {
        Alert.alert("Not Registered", "Please register first.", [
          { text: "Cancel", style: "cancel" },
          { text: "Register", onPress: () => router.push("/(auth)/register") },
        ]);
      } else if (errorMsg === "Invalid password") {
        setError("Invalid password");
        setAttempts((prev) => prev + 1);
      } else {
        Alert.alert("Error", errorMsg);
      }
    }
  };

  const handleLoginWithOtp = async () => {
    try {
      await sendLoginOtp(phone, role);
      router.push({ pathname: "/verify-otp", params: { phone, role } });
    } catch {
      Alert.alert("Error", "Failed to send OTP");
    }
  };

  return (
    <>
      {/* Status Bar fix */}
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Fixed Header (title + subtitle) */}
        <View style={styles.header}>
          <Text
            variant="headlineMedium"
            style={[styles.title, { color: theme.colors.onBackground }]}
          >
            Welcome Back 👋
          </Text>
          <Text
            variant="bodyMedium"
            style={[styles.subtitle, { color: theme.colors.onBackground }]}
          >
            Login to continue
          </Text>
        </View>

        {/* Scrollable Form Section */}
        <KeyboardAwareScrollView
          contentContainerStyle={styles.formContainer}
          enableOnAndroid
          extraScrollHeight={Platform.OS === "ios" ? 20 : 40}
        >
          {/* Phone input */}
          <TextInput
            label="Phone Number"
            mode="outlined"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              setError("");
            }}
            style={styles.input}
          />

          {/* Password input */}
          <TextInput
            label="Password"
            mode="outlined"
            secureTextEntry
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setError("");
            }}
            style={styles.input}
            error={!!error}
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          {/* Login Button */}
          <Button
            mode="contained"
            onPress={handleLogin}
            style={styles.button}
            contentStyle={{ paddingVertical: 6 }}
          >
            Login
          </Button>

          {/* OTP fallback */}
          {attempts >= 1 && (
            <Button mode="text" onPress={handleLoginWithOtp}>
              Forgot password? Login with OTP
            </Button>
          )}

          {/* Register link */}
          <Button mode="text" onPress={() => router.push("/(auth)/register")}>
            New user? Register here
          </Button>
        </KeyboardAwareScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", 
    marginTop: StatusBar.currentHeight || 0,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 80,
  },
  title: {
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 10,
  },
  formContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginVertical: 16,
    borderRadius: 8,
  },
  error: {
    color: "red",
    marginBottom: 10,
    textAlign: "center",
  },
});

export default withGuest(LoginScreen);
