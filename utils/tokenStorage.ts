// MilkyMustApp\utils\tokenStorage.ts
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const isWeb = Platform.OS === "web";
const store = {
  getItem: (k: string) => (isWeb ? AsyncStorage.getItem(k) : SecureStore.getItemAsync(k)),
  setItem: (k: string, v: string) => (isWeb ? AsyncStorage.setItem(k, v) : SecureStore.setItemAsync(k, v)),
  removeItem: (k: string) => (isWeb ? AsyncStorage.removeItem(k) : SecureStore.deleteItemAsync(k)),
};

const ACCESS = "access";
const REFRESH = "refresh";
const USER = "user";

export const saveTokens = async (access: string, refresh: string) => {
  await store.setItem(ACCESS, access);
  await store.setItem(REFRESH, refresh);
};

export const getAccessToken = () => store.getItem(ACCESS);
export const getRefreshToken = () => store.getItem(REFRESH);

export const saveUser = async (user: any) => store.setItem(USER, JSON.stringify(user));
export const getUser = async () => {
  const u = await store.getItem(USER);
  return u ? JSON.parse(u) : null;
};

export const clearAuth = async () => {
  await store.removeItem(ACCESS);
  await store.removeItem(REFRESH);
  await store.removeItem(USER);
};
