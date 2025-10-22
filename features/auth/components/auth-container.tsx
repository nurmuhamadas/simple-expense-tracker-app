import { BackButton, Button, Typo } from "@/components";
import { spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { verticalScale } from "@/utils/styling";
import { ReactNode, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

interface AuthContainerProps {
  children: ReactNode;
  title1: string;
  title2: string;
  description: string;
  buttonText: string;
  question: string;
  questionActionText: string;
  onQuestionActionPress: () => void;
  onSubmit: () => Promise<void>;
}
export function AuthContainer({
  title1,
  title2,
  description,
  buttonText,
  children,
  question,
  questionActionText,
  onQuestionActionPress,
  onSubmit,
}: AuthContainerProps) {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (isLoading) return;

    setIsLoading(true);
    await onSubmit();
    setIsLoading(false);
  };

  return (
    <View style={styles.container}>
      <BackButton />

      <View style={{ gap: 5, marginTop: spacingY._20 }}>
        <Typo size={30} fontWeight={800}>
          {title1}
        </Typo>
        <Typo size={30} fontWeight={800}>
          {title2}
        </Typo>
      </View>

      <View style={styles.form}>
        <Typo size={16} color={colors.textLighter}>
          {description}
        </Typo>

        {children}

        <Button onPress={handleSubmit} loading={isLoading}>
          <Typo fontWeight={"700"} color={colors.neutral1000} size={21}>
            {buttonText}
          </Typo>
        </Button>
      </View>

      <View style={styles.footer}>
        <Typo size={15}>{question}</Typo>
        <Pressable onPress={onQuestionActionPress}>
          <Typo
            size={15}
            color={colors.primary}
            fontWeight={"700"}
            style={styles.footerText}
          >
            {questionActionText}
          </Typo>
        </Pressable>
      </View>
    </View>
  );
}

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      gap: spacingY._30,
      paddingHorizontal: spacingX._20,
    },
    welcomeText: {
      fontSize: verticalScale(20),
      fontWeight: "bold",
      color: colors.text,
    },
    form: {
      gap: spacingY._20,
    },
    forgotPassword: {
      textAlign: "right",
      color: colors.text,
      fontWeight: "500",
    },
    footer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 5,
    },
    footerText: {
      textAlign: "center",
      fontSize: verticalScale(15),
    },
  });
