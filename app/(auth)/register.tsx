import { Input, ScreenWrapper } from "@/components";
import { useTheme } from "@/context/theme-context";
import { AuthContainer, RegisterEntityType, useAuth } from "@/features/auth";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { AtIcon, LockIcon, UserIcon } from "phosphor-react-native";
import { useRef } from "react";

const RegisterScreen = () => {
  const router = useRouter();

  const { register } = useAuth();
  const { colors } = useTheme();

  const data = useRef<RegisterEntityType>({
    email: "",
    name: "",
    password: "",
  });

  const handleChange = (key: keyof RegisterEntityType, value: string) => {
    data.current = {
      ...data.current,
      [key]: value,
    };
  };

  const handleSubmit = async () => {
    await register(data.current);
  };

  return (
    <ScreenWrapper>
      <AuthContainer
        title1="Let's"
        title2="Get Started"
        description="Create an account to track your expenses"
        question="Already have an account?"
        questionActionText="Sign In"
        onQuestionActionPress={() => router.push("/login")}
        buttonText="Sign Up"
        onSubmit={handleSubmit}
      >
        <Input
          placeholder="Enter your name"
          textContentType="name"
          onChangeText={(value) => handleChange("name", value)}
          icon={
            <UserIcon
              size={verticalScale(26)}
              color={colors.neutral300}
              weight="fill"
            />
          }
        />
        <Input
          placeholder="Enter your email"
          textContentType="emailAddress"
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
      </AuthContainer>
    </ScreenWrapper>
  );
};

export default RegisterScreen;
