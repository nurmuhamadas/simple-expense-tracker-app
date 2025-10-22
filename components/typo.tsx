import { useTheme } from "@/context/theme-context";
import { verticalScale } from "@/utils/styling";
import { Text, TextProps, TextStyle } from "react-native";

interface Props {
  size?: number;
  color?: string;
  fontWeight?: TextStyle["fontWeight"];
  children: any | null;
  style?: TextStyle;
  textProps?: TextProps;
}
export const Typo = ({
  children,
  color,
  fontWeight = "400",
  size,
  style,
  textProps = {},
}: Props) => {
  const { colors } = useTheme();

  const textStyle = {
    color: color ?? colors.text,
    fontWeight,
    fontSize: size ? verticalScale(size) : verticalScale(18),
  };
  if (children) {
    return (
      <Text style={[textStyle, style]} {...textProps}>
        {children}
      </Text>
    );
  }
  return <Text>Typo</Text>;
};
