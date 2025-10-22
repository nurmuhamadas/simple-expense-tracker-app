import { radius } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { verticalScale } from "@/utils/styling";
import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native";
import { Loading } from "./loading";

interface Props extends TouchableOpacityProps {
  style?: ViewStyle;
  onPress?: () => void;
  loading?: boolean;
  children: React.ReactNode;
}
export const Button = ({
  children,
  style,
  loading = false,
  onPress,
}: Props) => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  if (loading) {
    return (
      <View style={[styles.button, style, { backgroundColor: "transparent" }]}>
        <Loading />
      </View>
    );
  }
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
      {children}
    </TouchableOpacity>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    button: {
      backgroundColor: colors.primary,
      borderRadius: radius._17,
      borderCurve: "continuous",
      height: verticalScale(52),
      justifyContent: "center",
      alignItems: "center",
    },
  });
