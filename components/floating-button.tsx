import { useTheme } from "@/context/theme-context";
import { verticalScale } from "@/utils/styling";
import { Icon } from "phosphor-react-native";
import React from "react";
import { StyleSheet } from "react-native";
import { Button } from "./button";

interface FloatingButtonProps {
  onPress: () => void;
  icon: Icon;
}
export function FloatingButton({ icon: Icon, onPress }: FloatingButtonProps) {
  const { colors } = useTheme();

  return (
    <Button style={styles.floatingButton} onPress={onPress}>
      <Icon size={verticalScale(24)} color={colors.neutral1000} weight="bold" />
    </Button>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    height: verticalScale(50),
    width: verticalScale(50),
    borderRadius: 50,
    position: "absolute",
    bottom: verticalScale(30),
    right: verticalScale(30),
  },
});
