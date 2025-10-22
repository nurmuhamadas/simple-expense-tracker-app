import { scale, verticalScale } from "@/utils/styling";

export const lightColors = {
  primary: "#84cc16",
  primaryLight: "#a3e635",
  primaryDark: "#65a30d",

  text: "#171717",
  textLight: "#404040",
  textLighter: "#737373",

  background: "#f5f5f5",
  card: "#ffffff",

  rose: "#ef4444",
  green: "#22c55e",

  white: "#ffffff",
  black: "#000000",

  loadingContainer: "rgba(255, 255, 255, 0.6)",

  neutral: "#000000",
  neutral50: "#171717",
  neutral100: "#262626",
  neutral200: "#404040",
  neutral300: "#525252",
  neutral350: "#737373",
  neutral400: "#a3a3a3",
  neutral500: "#CCCCCC",
  neutral600: "#d4d4d4",
  neutral700: "#e5e5e5",
  neutral800: "#f5f5f5",
  neutral900: "#fafafa",
  neutral1000: "#ffffff",
};

export const darkColors = {
  primary: "#a3e635",
  primaryLight: "#bef264",
  primaryDark: "#84cc16",

  text: "#fafafa",
  textLight: "#e5e5e5",
  textLighter: "#a3a3a3",

  background: "#171717",
  card: "#262626",

  rose: "#ef4444",
  green: "#4ade80",

  white: "#ffffff",
  black: "#000000",

  loadingContainer: "rgba(0, 0, 0, 0.6)",

  neutral: "#ffffff",
  neutral50: "#fafafa",
  neutral100: "#f5f5f5",
  neutral200: "#e5e5e5",
  neutral300: "#d4d4d4",
  neutral350: "#CCCCCC",
  neutral400: "#a3a3a3",
  neutral500: "#737373",
  neutral600: "#525252",
  neutral700: "#404040",
  neutral800: "#262626",
  neutral900: "#171717",
  neutral1000: "#000000",
};

export const spacingX = {
  _3: scale(3),
  _5: scale(5),
  _7: scale(7),
  _10: scale(10),
  _12: scale(12),
  _15: scale(15),
  _20: scale(20),
  _25: scale(25),
  _30: scale(30),
  _35: scale(35),
  _40: scale(40),
};

export const spacingY = {
  _5: verticalScale(5),
  _7: verticalScale(7),
  _10: verticalScale(10),
  _12: verticalScale(12),
  _15: verticalScale(15),
  _17: verticalScale(17),
  _20: verticalScale(20),
  _25: verticalScale(25),
  _30: verticalScale(30),
  _35: verticalScale(35),
  _40: verticalScale(40),
  _50: verticalScale(50),
  _60: verticalScale(60),
};

export const radius = {
  _3: verticalScale(3),
  _6: verticalScale(6),
  _10: verticalScale(10),
  _12: verticalScale(12),
  _15: verticalScale(15),
  _17: verticalScale(17),
  _20: verticalScale(20),
  _30: verticalScale(30),
};
