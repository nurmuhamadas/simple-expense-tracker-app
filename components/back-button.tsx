import { colors, radius } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { CaretLeftIcon } from "phosphor-react-native";
import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";

interface BackButtonProps {
  style?: ViewStyle;
  iconSize?: number;
}
const BackButton = ({ style, iconSize = 24 }: BackButtonProps) => {
  const router = useRouter();

  return (
    <TouchableOpacity onPress={router.back} style={[styles.button, style]}>
      <CaretLeftIcon
        size={verticalScale(iconSize)}
        color={colors.white}
        weight="bold"
      />
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.neutral600,
    alignSelf: "flex-start",
    borderRadius: radius._12,
    borderCurve: "continuous",
    padding: 5,
  },
});
