// MilkyMustApp/theme.ts
import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#D1A700",
    background: "#FFFFFF",
    surface: "#FFFFFF",
    text: "#000000",
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#D1A700",
    background: "#121212",
    surface: "#1E1E1E",
    text: "#FFFFFF",
  },
};
