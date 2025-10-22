import { ColorType, useTheme } from "@/context/theme-context";
import { Image, StyleSheet, View } from "react-native";

export default function Index() {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <Image
        resizeMode="contain"
        source={require("../assets/images/splashImage.png")}
        style={styles.logo}
      />
    </View>
  );
}
const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.neutral900,
    },
    logo: {
      height: "20%",
      aspectRatio: 1,
    },
  });
