import { radius, spacingX } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { verticalScale } from "@/utils/styling";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

interface InputProps extends TextInputProps {
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  inputRef?: React.RefObject<TextInput>;
}
export const Input = (props: InputProps) => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  return (
    <View style={[styles.container, props.containerStyle]}>
      {props.icon}
      <TextInput
        style={[styles.input, props.inputStyle]}
        placeholderTextColor={colors.neutral400}
        ref={props.inputRef}
        {...props}
      />
    </View>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      height: verticalScale(54),
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.neutral300,
      borderRadius: radius._17,
      borderCurve: "continuous",
      paddingHorizontal: spacingX._15,
      gap: spacingX._10,
    },
    input: {
      flex: 1,
      color: colors.neutral,
      fontSize: verticalScale(14),
    },
  });
