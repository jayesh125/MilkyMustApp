// MilkyMustApp\hooks\useAuth.ts
import { useAuthContext } from "../contexts/AuthContext";

export const useAuth = () => {
  const { user, requestRegisterOtp, verifyRegisterOtpFn, logoutUser, loading } = useAuthContext();
  return { user, requestRegisterOtp, verifyRegisterOtpFn, logoutUser, loading };
};
