// app\(auth)\complete-distributor-profile.tsx
import { useState, useRef, useEffect } from "react";
import {
  View,
  StyleSheet,
  Alert,
  Platform,
  StatusBar,
  Animated,
} from "react-native";
import { Text, TextInput, Button, useTheme } from "react-native-paper";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { router } from "expo-router";
import { useAuthContext } from "@/contexts/AuthContext";
import { useAuth } from "@/hooks/useAuth";
import { updateProfile, setPassword, getMe } from "@/services/authService";
import { getPasswordStrength } from "@/utils/passwordStrength";

export default function CompleteProfileScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [farmName, setFarmName] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPwd] = useState("");
  const [confirmPassword, setConfirmPwd] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const { setUser } = useAuthContext();
  const { user } = useAuth();
  const theme = useTheme();
  const isDark = theme.dark;

  const passwordStrength = password ? getPasswordStrength(password) : null;
  const isFormValid =
    firstName.trim() &&
    lastName.trim() &&
    farmName.trim() &&
    address.trim() &&
    password &&
    confirmPassword &&
    password === confirmPassword &&
    passwordStrength !== "Weak";

  const animatedWidth = useRef(new Animated.Value(0)).current;

  // Animate password strength bar
  useEffect(() => {
    let targetWidth = 0;
    if (passwordStrength === "Weak") targetWidth = 0.25;
    else if (passwordStrength === "Medium") targetWidth = 0.5;
    else if (passwordStrength === "Strong") targetWidth = 0.75;
    else if (passwordStrength === "Very Strong") targetWidth = 1;

    Animated.timing(animatedWidth, {
      toValue: targetWidth,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [passwordStrength]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!firstName) newErrors.firstName = "First name is required";
    if (!lastName) newErrors.lastName = "Last name is required";
    if (!farmName) newErrors.farmName = "Farm name is required";
    if (!address) newErrors.address = "Address is required";
    if (!password) newErrors.password = "Password is required";

    if (!confirmPassword)
      newErrors.confirmPassword = "Confirm password is required";

    if (password && confirmPassword && password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleComplete = async () => {
    if (!validateForm()) return;
    try {
      await updateProfile({
        first_name: firstName,
        last_name: lastName,
        farm_name: farmName,
        address,
      });

      await setPassword(password);

      const freshUser = await getMe();
      setUser(freshUser);

      Alert.alert("Success", "Profile setup complete!");
      router.replace("/(tabs)/home");
    } catch (err: any) {
      Alert.alert(
        "Error",
        err?.response?.data?.error || "Failed to complete profile"
      );
    }
  };

  const renderInput = (
    label: string,
    value: string,
    setValue: (v: string) => void,
    error?: string,
    secureTextEntry?: boolean,
    toggleSecure?: () => void,
    isSecureVisible?: boolean
  ) => (
    <TextInput
      label={label}
      mode="outlined"
      value={value}
      onChangeText={setValue}
      secureTextEntry={secureTextEntry && !isSecureVisible}
      style={styles.input}
      error={!!error}
      right={
        toggleSecure ? (
          <TextInput.Icon
            icon={isSecureVisible ? "eye-off" : "eye"}
            onPress={toggleSecure}
            forceTextInputFocus={false}
          />
        ) : undefined
      }
    />
  );

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Status bar */}
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      {/* Fixed header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.onBackground }]}>
          Welcome {user?.profile?.first_name || user?.phone}!
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.onBackground }]}>
          Please fill in the details below.
        </Text>
      </View>

      {/* Scrollable form */}
      <KeyboardAwareScrollView
        contentContainerStyle={styles.formContainer}
        enableOnAndroid
        extraScrollHeight={Platform.OS === "ios" ? 20 : 40}
        keyboardShouldPersistTaps="handled"
      >
        {renderInput("First Name", firstName, setFirstName, errors.firstName)}
        {renderInput("Last Name", lastName, setLastName, errors.lastName)}
        {renderInput("Farm Name", farmName, setFarmName, errors.farmName)}
        {renderInput("Address", address, setAddress, errors.address)}
        {renderInput(
          "Set Password",
          password,
          setPwd,
          errors.password,
          true,
          () => setShowPassword(!showPassword),
          showPassword
        )}

        {/* Password Strength Bar */}
        {password.length >= 2 && passwordStrength && (
          <View style={{ marginBottom: 10 }}>
            <View style={styles.strengthBarBackground}>
              <Animated.View
                style={[
                  styles.strengthBarFill,
                  {
                    width: animatedWidth.interpolate({
                      inputRange: [0, 1],
                      outputRange: ["0%", "100%"],
                    }),
                    backgroundColor:
                      passwordStrength === "Weak"
                        ? "#FF4D4D"
                        : passwordStrength === "Medium"
                        ? "#FFA500"
                        : passwordStrength === "Strong"
                        ? "#4CAF50"
                        : "#2196F3",
                  },
                ]}
              />
            </View>
            <Text
              style={{
                marginTop: 5,
                color:
                  passwordStrength === "Weak"
                    ? "#FF4D4D"
                    : passwordStrength === "Medium"
                    ? "#FFA500"
                    : passwordStrength === "Strong"
                    ? "#4CAF50"
                    : "#2196F3",
              }}
            >
              Password strength: {passwordStrength}
            </Text>
          </View>
        )}

        {renderInput(
          "Confirm Password",
          confirmPassword,
          setConfirmPwd,
          errors.confirmPassword,
          true,
          () => setShowConfirmPassword(!showConfirmPassword),
          showConfirmPassword
        )}

        <Button
          mode="contained"
          onPress={handleComplete}
          disabled={!isFormValid}
          style={[
            styles.button,
            { backgroundColor: isFormValid ? "#4CAF50" : "#ccc" },
          ]}
          contentStyle={{ paddingVertical: 10 }}
        >
          Complete Profile
        </Button>
      </KeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: "center", paddingHorizontal: 24, marginBottom: 20 },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center",
  },
  subtitle: { fontSize: 16, textAlign: "center" },
  formContainer: { paddingHorizontal: 24, paddingBottom: 40 },
  input: { marginBottom: 16 },
  button: { marginVertical: 16, borderRadius: 8 },
  strengthBarBackground: {
    height: 8,
    width: "100%",
    backgroundColor: "#eee",
    borderRadius: 4,
    overflow: "hidden",
  },
  strengthBarFill: { height: 8, borderRadius: 4 },
});
