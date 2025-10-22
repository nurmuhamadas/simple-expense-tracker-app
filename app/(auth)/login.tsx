import { Input, ScreenWrapper, Typo } from "@/components";
import { useTheme } from "@/context/theme-context";
import { AuthContainer, LoginEntityType, useAuth } from "@/features/auth";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { AtIcon, LockIcon } from "phosphor-react-native";
import { useRef } from "react";

const LoginScreen = () => {
  const router = useRouter();

  const { login } = useAuth();
  const { colors } = useTheme();

  const data = useRef<LoginEntityType>({
    email: "",
    password: "",
  });

  const handleChange = (key: keyof LoginEntityType, value: string) => {
    data.current = {
      ...data.current,
      [key]: value,
    };
  };

  const handleSubmit = async () => {
    await login(data.current);
  };

  return (
    <ScreenWrapper>
      <AuthContainer
        title1="Hey,"
        title2="Welcome Back"
        description="Login now to track all your expenses"
        question="Don't have an account?"
        questionActionText="Sign Up"
        onQuestionActionPress={() => router.push("/register")}
        buttonText="Sign In"
        onSubmit={handleSubmit}
      >
        <Input
          placeholder="Enter your email"
          onChangeText={(value) => handleChange("email", value)}
          icon={
            <AtIcon
              size={verticalScale(26)}
              color={colors.neutral300}
              weight="fill"
            />
          }
        />
        <Input
          placeholder="Enter your password"
          secureTextEntry
          onChangeText={(value) => handleChange("password", value)}
          icon={
            <LockIcon
              size={verticalScale(26)}
              color={colors.neutral300}
              weight="fill"
            />
          }
        />

        <Typo size={14} color={colors.text} style={{ alignSelf: "flex-end" }}>
          Forgot Password?
        </Typo>
      </AuthContainer>
    </ScreenWrapper>
  );
};

export default LoginScreen;
