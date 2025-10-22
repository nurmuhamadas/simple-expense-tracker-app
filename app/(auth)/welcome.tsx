import { Button, ScreenWrapper, Typo } from "@/components";
import { spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";

const WelcomeScreen = () => {
  const router = useRouter();

  const { colors } = useTheme();

  const styles = getStyles(colors);

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View
          style={{
            flex: 1,
            justifyContent: "space-between",
          }}
        >
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push("/login")}
          >
            <Typo fontWeight={"500"}>Sign In</Typo>
          </TouchableOpacity>

          <Animated.Image
            entering={FadeIn.duration(500)}
            source={require("../../assets/images/welcome.png")}
            style={styles.welcomeImage}
            resizeMode="contain"
          />
          <View />
        </View>

        <View style={styles.footer}>
          <Animated.View
            entering={FadeInDown.duration(1000).delay(200)}
            style={{ alignItems: "center" }}
          >
            <Typo size={30} fontWeight="800">
              Always take control
            </Typo>
            <Typo size={30} fontWeight="800">
              of your finances
            </Typo>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(1000).delay(300)}
            style={{
              alignItems: "center",
              gap: 2,
            }}
          >
            <Typo size={17} color={colors.textLight}>
              Finances must be arranged to set a better
            </Typo>
            <Typo size={17} color={colors.textLight}>
              lifestyle in future
            </Typo>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(1000).delay(400)}
            style={styles.buttonContainer}
          >
            <Button onPress={() => router.push("/register")}>
              <Typo size={22} color={colors.neutral900} fontWeight="600">
                Get Started
              </Typo>
            </Button>
          </Animated.View>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default WelcomeScreen;

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
    },
    welcomeImage: {
      width: "100%",
      height: verticalScale(300),
      alignSelf: "center",
    },
    loginButton: {
      alignSelf: "flex-end",
      marginRight: spacingX._20,
    },
    footer: {
      backgroundColor: colors.neutral900,
      alignItems: "center",
      paddingTop: verticalScale(30),
      paddingBottom: verticalScale(45),
      gap: spacingY._20,
      elevation: 10,
      shadowRadius: 25,
      shadowOpacity: 0.15,
    },
    buttonContainer: {
      width: "100%",
      paddingHorizontal: spacingX._25,
    },
  });
