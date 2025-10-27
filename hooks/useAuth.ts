// MilkyMustApp\hooks\useAuth.ts
import { sendRegisterOtp, verifyRegisterOtp } from "@/services/authService";
import { useAuthContext } from "../contexts/AuthContext";

// Custom hook to expose authentication-related functionality
export const useAuth = () => {
  const { user, logoutUser, loading } = useAuthContext();

  // Function to request OTP for registration with role
  const requestRegisterOtp = async (phone: string, role: string) => {
    return sendRegisterOtp(phone, role);
  };

  // Function to verify OTP during registration
  const verifyRegisterOtpFn = async (phone: string, code: string) => {
    return verifyRegisterOtp(phone, code);
  };

  return {
    user,
    requestRegisterOtp,
    verifyRegisterOtpFn,
    logoutUser,
    loading,
  };
};
