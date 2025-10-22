import { spacingY } from "@/constants/theme";
import { useTheme } from "@/context/theme-context";
import React from "react";
import { Platform, StyleSheet, View, ViewStyle } from "react-native";

const isIos = Platform.OS === "ios";

interface ModalWrapperProps {
  style?: ViewStyle;
  children: React.ReactNode;
  bg?: string;
}
export const ModalWrapper = ({ children, bg, style }: ModalWrapperProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: bg ?? colors.neutral800 },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: isIos ? spacingY._15 : 12,
    paddingBottom: isIos ? spacingY._20 : spacingY._10,
  },
});
