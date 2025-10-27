// services/authService.ts
import { validatePassword } from "@/utils/passwordValidator";
import apiClient from "./apiClient";
import { saveTokens, saveUser } from "@/utils/tokenStorage";


// public
export const sendRegisterOtp = (phone: string, role: string) =>
  apiClient.post("auth/send-otp/register/", { phone, role }, { skipAuthRefresh: true }).then((r) => r.data);

export const sendLoginOtp = (phone: string, role: string) =>
  apiClient.post("auth/send-otp/login/", { phone, role }, { skipAuthRefresh: true }).then((r) => r.data);

export const verifyRegisterOtp = async (phone: string, code: string) => {
  const res = await apiClient.post(
    "auth/verify-otp/register/",
    { phone, code },
    { skipAuthRefresh: true }
  );
  const { access, refresh, user } = res.data;

  if (access && refresh) await saveTokens(access, refresh);
  if (user) await saveUser(user);

  return res.data;
};

export const verifyLoginOtp = async (phone: string, code: string) => {
  const res = await apiClient.post(
    "auth/verify-otp/login/",
    { phone, code },
    { skipAuthRefresh: true }
  );
  const { access, refresh } = res.data;
  if (access && refresh) await saveTokens(access, refresh);
  return res.data;
};

export async function phonePasswordLogin(phone: string, password: string) {
  const res = await apiClient.post("auth/login/", { phone, password }, { skipAuthRefresh: true });
  const { access, refresh } = res.data;

  const meRes = await apiClient.get("auth/me/", {
    headers: { Authorization: `Bearer ${access}` },
    skipAuthRefresh: true,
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
}) => apiClient.patch("auth/profile/update/", payload).then((r) => r.data);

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
