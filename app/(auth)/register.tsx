import { Input, ScreenWrapper } from "@/components";
import { colors } from "@/constants/theme";
import { AuthContainer } from "@/features/auth";
import { useAuth } from "@/features/auth/context/auth-context";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { AtIcon, LockIcon, UserIcon } from "phosphor-react-native";
import { useRef } from "react";

const RegisterScreen = () => {
  const router = useRouter();

  const { register } = useAuth();

  const emailRef = useRef("");
  const nameRef = useRef("");
  const passwordRef = useRef("");

  const handleSubmit = async () => {
    await register({
      email: emailRef.current,
      password: passwordRef.current,
      name: nameRef.current,
    });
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
          onChangeText={(value) => (nameRef.current = value)}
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
          onChangeText={(value) => (emailRef.current = value)}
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
          onChangeText={(value) => (passwordRef.current = value)}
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
