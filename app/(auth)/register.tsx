import { useState } from "react";
import {
  StyleSheet,
  Alert,
  View,
  Platform,
  StatusBar,
} from "react-native";
import {
  Text,
  TextInput,
  Button,
  useTheme,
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
  const theme = useTheme();
  const isDark = theme.dark;

  const handleSendOtp = async () => {
    try {
      await requestRegisterOtp(phone);
      Alert.alert("OTP Sent", `OTP sent to ${phone}`);
      setOtpSent(true);
    } catch (err: any) {
      Alert.alert("Error", err?.response?.data?.error || "Failed to send OTP");
    }
  };

  const handleVerify = async () => {
    try {
      const res = await verifyRegisterOtpFn(phone, code);
      const isComplete = res?.user?.profile?.is_complete ?? false;

      if (isComplete) {
        router.replace("/(tabs)/home");
      } else {
        router.replace("/complete-profile"); // in case you want profile completion
      }
    } catch (err: any) {
      Alert.alert("Error", err?.response?.data?.error || "Invalid OTP");
    }
  };

  return (
    <>
      {/* Fix status bar text visibility */}
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Fixed Header */}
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

        {/* Scrollable Form */}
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
            onChangeText={setPhone}
            style={styles.input}
          />

          {/* OTP Input (only after send) */}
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

          {/* Buttons */}
          {!otpSent ? (
            <Button
              mode="contained"
              onPress={handleSendOtp}
              style={styles.button}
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

          {/* Go back to Login */}
          <Button
            mode="text"
            onPress={() => router.replace("/(auth)/login")}
          >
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
});

export default withGuest(RegisterScreen);
