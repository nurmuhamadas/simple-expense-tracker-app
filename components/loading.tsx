import { useTheme } from "@/context/theme-context";
import { ActivityIndicator, ActivityIndicatorProps, View } from "react-native";

export const Loading = ({ size, color }: ActivityIndicatorProps) => {
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size={size} color={color ?? colors.primary} />
    </View>
  );
};
