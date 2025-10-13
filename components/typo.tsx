import { colors } from "@/constants/theme";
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
const Typo = ({
  children,
  color = colors.text,
  fontWeight = "400",
  size,
  style,
  textProps = {},
}: Props) => {
  const textStyle = {
    color,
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

export default Typo;
