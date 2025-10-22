import { darkColors, lightColors } from "@/constants/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { useColorScheme } from "react-native";

export type ColorType = typeof lightColors;
export type ThemeType = "light" | "dark" | "system";
export type ThemeContextType = {
  theme: ThemeType;
  colors: ColorType;
  isDark: boolean;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  colors: lightColors,
  isDark: false,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const systemScheme = useColorScheme();

  const [userTheme, setUserTheme] = useState<ThemeType>("system");

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("userTheme");
        if (savedTheme) {
          setUserTheme(savedTheme as ThemeType);
        }
      } catch (e) {
        console.error("Failed to load theme from storage", e);
      }
    };
    loadTheme();
  }, []);

  const activeTheme = userTheme === "system" ? systemScheme : userTheme;
  const isDark = activeTheme === "dark";
  const colors = isDark ? darkColors : lightColors;

  const toggleTheme = () => {
    const newTheme = activeTheme === "dark" ? "light" : "dark";
    setUserTheme(newTheme);
    try {
      AsyncStorage.setItem("userTheme", newTheme);
    } catch (e) {
      console.error("Failed to save theme to storage", e);
    }
  };

  const value = {
    theme: userTheme,
    colors,
    isDark,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
