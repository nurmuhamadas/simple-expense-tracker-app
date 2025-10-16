import { colors, spacingY } from "@/constants/theme";
import React from "react";
import { Platform, StyleSheet, View, ViewStyle } from "react-native";

const isIos = Platform.OS === "ios";

interface ModalWrapperProps {
  style?: ViewStyle;
  children: React.ReactNode;
  bg?: string;
}
const ModalWrapper = ({
  children,
  bg = colors.neutral800,
  style,
}: ModalWrapperProps) => {
  return (
    <View style={[styles.container, { backgroundColor: bg }, style]}>
      {children}
    </View>
  );
};

export default ModalWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: isIos ? spacingY._15 : 12,
    paddingBottom: isIos ? spacingY._20 : spacingY._10,
  },
});
