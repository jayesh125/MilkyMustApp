// MilkyMustApp/contexts/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import {
  getMe,
  verifyRegisterOtp,
  verifyLoginOtp,
  sendRegisterOtp,
  sendLoginOtp,
  phonePasswordLogin,
  setPassword,
  logout,
  logoutAll,
} from "@/services/authService";
import {
  saveTokens,
  saveUser,
  getUser,
  clearAuth,
  getRefreshToken,
  getAccessToken,
} from "@/utils/tokenStorage";
import apiClient, { setOnLogout } from "@/services/apiClient";
import { router } from "expo-router";
import { User } from "@/types/auth";


type AuthResponse = {
  access: string;
  refresh: string;
  user: User;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  requestRegisterOtp: (phone: string, role: string) => Promise<void>;
  requestLoginOtp: (phone: string, role: string) => Promise<void>;
  verifyRegisterOtpFn: (phone: string, code: string) => Promise<AuthResponse>;
  verifyLoginOtpFn: (phone: string, code: string) => Promise<AuthResponse>;
  loginWithPassword: (phone: string, password: string) => Promise<AuthResponse>;
  setNewPassword: (password: string) => Promise<void>;
  logoutUser: (all?: boolean) => Promise<void>;
  reloadMe: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
};


const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthResponse["user"] | null>(null);
  const [loading, setLoading] = useState(true);

  // handle token expiry → logout
  useEffect(() => {
    setOnLogout(async () => {
      await clearAuth();
      setUser(null);
      setLoading(false);
      router.replace("/(auth)/login");
    });
  }, []);

  // restore session
  useEffect(() => {
    const init = async () => {
      try {
        const cached = await getUser();
        if (cached) setUser(cached);

        const access = await getAccessToken();
        if (!access) {
          setLoading(false);
          return;
        }

        const me = await getMe();
        setUser(me);
        await saveUser(me);
      } catch (err) {
        console.warn("init getMe failed:", err);
        await clearAuth();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // ---- OTP Register/Login ----
  const requestRegisterOtp = async (phone: string, role: string) => {
    await sendRegisterOtp(phone, role);
  };

  const requestLoginOtp = async (phone: string, role: string) => {
    await sendLoginOtp(phone, role);
  };

  const verifyRegisterOtpFn = async (
    phone: string,
    code: string
  ): Promise<AuthResponse> => {
    setLoading(true);
    try {
      const res: AuthResponse = await verifyRegisterOtp(phone, code);
      await saveTokens(res.access, res.refresh);
      await saveUser(res.user);
      setUser(res.user);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const verifyLoginOtpFn = async (
    phone: string,
    code: string
  ): Promise<AuthResponse> => {
    setLoading(true);
    try {
      const res: AuthResponse = await verifyLoginOtp(phone, code);
      await saveTokens(res.access, res.refresh);
      await saveUser(res.user);
      setUser(res.user);
      return res;
    } finally {
      setLoading(false);
    }
  };

  // ---- Phone + Password ----
  const loginWithPassword = async (
    phone: string,
    password: string
  ): Promise<AuthResponse> => {
    setLoading(true);
    try {
      const res = await phonePasswordLogin(phone, password);
      await saveTokens(res.access, res.refresh);
      await saveUser(res.user);
      setUser(res.user);
      return res;
    } finally {
      setLoading(false);
    }
  };

  // ---- Set Password ----
  const setNewPassword = async (password: string) => {
    await setPassword(password);
  };

  // ---- Reload ----
  const reloadMe = async () => {
    const me = await getMe();
    await saveUser(me);
    setUser(me);
  };

  // ---- Logout ----
  const logoutUser = async (all: boolean = false) => {
    setLoading(true);
    try {
      const refresh = await getRefreshToken();
      if (refresh) {
        if (all) await logoutAll();
        else await logout(refresh);
      }
    } catch (err) {
      console.warn("Logout failed:", err);
    } finally {
      await clearAuth();
      setUser(null);
      setLoading(false);
      router.replace("/(auth)/login");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        requestRegisterOtp,
        requestLoginOtp,
        verifyRegisterOtpFn,
        verifyLoginOtpFn,
        loginWithPassword,
        setNewPassword,
        logoutUser,
        reloadMe,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used inside AuthProvider");
  return ctx;
};

export const useUser = () => {
  const { user } = useAuthContext();
  return user;
};
