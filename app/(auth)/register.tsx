import { Input, ScreenWrapper } from "@/components";
import { colors } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { AuthContainer } from "@/features/auth";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { AtIcon, LockIcon, UserIcon } from "phosphor-react-native";
import { useRef } from "react";
import { Alert } from "react-native";

const RegisterScreen = () => {
  const router = useRouter();

  const { register } = useAuth();

  const emailRef = useRef("");
  const nameRef = useRef("");
  const passwordRef = useRef("");

  const handleSubmit = async () => {
    if (!emailRef.current || !passwordRef.current || !nameRef.current) {
      Alert.alert("Sign Up", "Please fill in all the fields");
      return;
    }

    const res = await register(
      emailRef.current,
      passwordRef.current,
      nameRef.current
    );

    if (!res.success) {
      Alert.alert("Sign Up", res.message);
    }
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
