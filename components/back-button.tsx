import { radius } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { CaretLeftIcon } from "phosphor-react-native";
import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";

interface BackButtonProps {
  style?: ViewStyle;
  iconSize?: number;
}
export const BackButton = ({ style, iconSize = 24 }: BackButtonProps) => {
  const router = useRouter();

  const { colors } = useTheme();

  const styles = getStyles(colors);

  return (
    <TouchableOpacity onPress={router.back} style={[styles.button, style]}>
      <CaretLeftIcon
        size={verticalScale(iconSize)}
        color={colors.neutral}
        weight="bold"
      />
    </TouchableOpacity>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    button: {
      backgroundColor: colors.neutral600,
      alignSelf: "flex-start",
      borderRadius: radius._12,
      borderCurve: "continuous",
      padding: 5,
    },
  });
