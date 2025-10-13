import { colors } from "@/constants/theme";
import React from "react";
import { Dimensions, Platform, StatusBar, View, ViewStyle } from "react-native";

const { height } = Dimensions.get("window");

interface Props {
  style?: ViewStyle;
  children: React.ReactNode;
}
const ScreenWrapper = ({ children, style }: Props) => {
  const paddingTop = Platform.OS === "ios" ? 0.06 * height : 12;

  return (
    <View
      style={{
        paddingTop,
        flex: 1,
        backgroundColor: colors.neutral900,
      }}
    >
      <StatusBar barStyle="light-content" />
      {children}
    </View>
  );
};

export default ScreenWrapper;
