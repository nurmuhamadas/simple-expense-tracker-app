import { colors } from "@/constants/theme";
import { ActivityIndicator, ActivityIndicatorProps, View } from "react-native";

export const Loading = ({
  size,
  color = colors.primary,
}: ActivityIndicatorProps) => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};
