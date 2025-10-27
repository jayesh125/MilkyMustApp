// app\(auth)\register.tsx
import { useState } from "react";
import {
  StyleSheet,
  Alert,
  View,
  Platform,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import {
  Text,
  TextInput,
  Button,
  useTheme,
  RadioButton,
} from "react-native-paper";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { router } from "expo-router";
import { withGuest } from "@/utils/withGuest";
import { useAuth } from "@/hooks/useAuth";

function RegisterScreen() {
  const { requestRegisterOtp, verifyRegisterOtpFn } = useAuth();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [role, setRole] = useState("CUSTOMER");
  const [error, setError] = useState("");
  const theme = useTheme();
  const isDark = theme.dark;

  const isPhoneValid = phone.length === 10;

  const handleSendOtp = async () => {
    try {
      await requestRegisterOtp(phone, role);
      Alert.alert("OTP Sent", `OTP sent to ${phone}`);
      setOtpSent(true);
    } catch (err: any) {
      setError(err.response?.data || err.message || "Failed to send OTP");
      console.error("OTP send error:", err.response?.data || err.message);
      Alert.alert("Error", err.response?.data?.error || "Failed to send OTP");
    }
  };

  const handleVerify = async () => {
    try {
      const res = await verifyRegisterOtpFn(phone, code);
      const isComplete = res?.user?.profile?.is_complete ?? false;
      const role = res?.user?.role;

      if (isComplete) {
        router.replace("/(tabs)/home");
      } else {
        if (role === "CUSTOMER")
          router.replace("/(auth)/complete-customer-profile");
        else if (role === "DISTRIBUTOR")
          router.replace("/(auth)/complete-distributor-profile");
        else if (role === "DELIVERY_BOY")
          router.replace("/(auth)/complete-deliveryboy-profile");
      }
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.error || "Invalid OTP");
    }
  };

  return (
    <>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <View style={styles.header}>
          <Text
            variant="headlineMedium"
            style={[styles.title, { color: theme.colors.onBackground }]}
          >
            Create Account 🐄
          </Text>
          <Text
            variant="bodyMedium"
            style={[styles.subtitle, { color: theme.colors.onBackground }]}
          >
            Register to get started
          </Text>
        </View>

        <KeyboardAwareScrollView
          contentContainerStyle={styles.formContainer}
          enableOnAndroid
          extraScrollHeight={Platform.OS === "ios" ? 20 : 40}
        >
          <View>
            <TextInput
              label="Phone Number"
              mode="outlined"
              keyboardType="number-pad"
              maxLength={10}
              value={phone}
              onChangeText={(text) => {
                const cleaned = text.replace(/[^0-9]/g, "");
                setPhone(cleaned);
              }}
              style={styles.input}
            />
            {phone.length > 0 && !isPhoneValid && (
              <Text style={{ color: "red", marginBottom: 8 }}>
                Phone number must be 10 digits
              </Text>
            )}
          </View>

          {/* Role Selection */}
          <Text variant="bodyMedium" style={{ marginBottom: 10 }}>
            Select Role:
          </Text>
          <RadioButton.Group onValueChange={setRole} value={role}>
            <View style={styles.radioRow}>
              <RadioButton value="CUSTOMER" />
              <Text style={styles.radioLabel}>Customer</Text>
            </View>
            <View style={styles.radioRow}>
              <RadioButton value="DISTRIBUTOR" />
              <Text style={styles.radioLabel}>Distributor</Text>
            </View>
            <View style={styles.radioRow}>
              <RadioButton value="DELIVERY_BOY" />
              <Text style={styles.radioLabel}>Delivery Boy</Text>
            </View>
          </RadioButton.Group>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          {otpSent && (
            <TextInput
              label="OTP"
              mode="outlined"
              keyboardType="number-pad"
              value={code}
              onChangeText={setCode}
              style={styles.input}
            />
          )}

          {!otpSent ? (
            <Button
              mode="contained"
              onPress={handleSendOtp}
              style={styles.button}
              disabled={!isPhoneValid}
              contentStyle={{ paddingVertical: 6 }}
            >
              Send OTP
            </Button>
          ) : (
            <Button
              mode="contained"
              onPress={handleVerify}
              style={styles.button}
              contentStyle={{ paddingVertical: 6 }}
            >
              Verify OTP
            </Button>
          )}

          <Button mode="text" onPress={() => router.replace("/(auth)/login")}>
            Already have an account? Login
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
    minWidth: 200,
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
  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  radioLabel: {
    fontSize: 16,
  },
  error: {
    color: "red",
    marginBottom: 10,
    textAlign: "center",
  },
});

export default withGuest(RegisterScreen);
