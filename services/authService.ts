// services/authService.ts
import { validatePassword } from "@/utils/passwordValidator";
import apiClient from "./apiClient";

// public
export const sendRegisterOtp = (phone: string) =>
  apiClient.post("auth/send-otp/register/", { phone }, { skipAuthRefresh: true }).then((r) => r.data);

export const sendLoginOtp = (phone: string) =>
  apiClient.post("auth/send-otp/login/", { phone }, { skipAuthRefresh: true }).then((r) => r.data);

export const verifyRegisterOtp = (phone: string, code: string) =>
  apiClient.post("auth/verify-otp/register/", { phone, code }, { skipAuthRefresh: true }).then((r) => r.data);

export const verifyLoginOtp = (phone: string, code: string) =>
  apiClient.post("auth/verify-otp/login/", { phone, code }, { skipAuthRefresh: true }).then((r) => r.data);

export async function phonePasswordLogin(phone: string, password: string) {
  // 1️⃣ Login (skip refresh)
  const res = await apiClient.post("auth/login/", { phone, password }, { skipAuthRefresh: true });
  const { access, refresh } = res.data;

  // 2️⃣ Fetch profile
  const meRes = await apiClient.get("auth/me/", {
    headers: { Authorization: `Bearer ${access}` },
    skipAuthRefresh: true, // also skip refresh here, since no tokens yet
  });

  return {
    access,
    refresh,
    user: meRes.data,
  };
}

export const refreshToken = (refresh: string) =>
  apiClient.post("auth/token/refresh/", { refresh }, { skipAuthRefresh: true }).then((r) => r.data);

// protected
export const getMe = () => apiClient.get("auth/me/").then((r) => r.data);

export const updateProfile = (payload: {
  first_name?: string;
  last_name?: string;
  farm_name?: string;
  address?: string;
}) => apiClient.patch("auth/profile/", payload).then((r) => r.data);

export const setPassword = async (password: string) => {
  const error = validatePassword(password);
  if (error) {
    throw new Error(error); // or return { success: false, message: error }
  }

  const response = await apiClient.post("auth/set-password/", { password });
  return response.data;
};

// logout
export const logout = (refresh: string) =>
  apiClient.post("auth/logout/", { refresh }).then((r) => r.data);

export const logoutAll = () =>
  apiClient.post("auth/logout-all/").then((r) => r.data);
