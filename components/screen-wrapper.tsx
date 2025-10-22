import { useTheme } from "@/context/theme-context";
import React from "react";
import { Dimensions, Platform, View, ViewStyle } from "react-native";

const { height } = Dimensions.get("window");

interface Props {
  style?: ViewStyle;
  children: React.ReactNode;
}
export const ScreenWrapper = ({ children, style }: Props) => {
  const { colors } = useTheme();

  const paddingTop = Platform.OS === "ios" ? 0.06 * height : 12;

  return (
    <View
      style={{
        paddingTop,
        flex: 1,
        backgroundColor: colors.neutral900,
      }}
    >
      {children}
    </View>
  );
};
