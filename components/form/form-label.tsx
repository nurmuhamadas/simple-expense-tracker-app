import { darkColors, spacingX } from "@/constants/theme";
import { useTheme } from "@/context/theme-context";
import { View } from "react-native";
import { Typo } from "../typo";

interface FormLabelProps {
  optional?: boolean;
  label: string;
}
export function FormLabel({ label, optional }: FormLabelProps) {
  const { colors } = useTheme();

  return optional ? (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacingX._15,
      }}
    >
      <Typo color={colors.neutral200}>{label}</Typo>
      <Typo color={darkColors.neutral500} size={14}>
        (optional)
      </Typo>
    </View>
  ) : (
    <Typo color={colors.neutral200}>{label}</Typo>
  );
}
