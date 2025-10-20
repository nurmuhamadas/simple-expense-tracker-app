import { Input, ScreenWrapper, Typo } from "@/components";
import { colors } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { AuthContainer } from "@/features/auth";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { AtIcon, LockIcon } from "phosphor-react-native";
import { useRef } from "react";
import { Alert } from "react-native";

const LoginScreen = () => {
  const router = useRouter();

  const { login } = useAuth();

  const emailRef = useRef("");
  const passwordRef = useRef("");

  const handleSubmit = async () => {
    if (!emailRef.current || !passwordRef.current) {
      Alert.alert("Login", "Please fill in all the fields");
      return;
    }

    const res = await login(emailRef.current, passwordRef.current);

    if (!res.success) {
      Alert.alert("Login Failed", res.message);
    }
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

        <Typo size={14} color={colors.text} style={{ alignSelf: "flex-end" }}>
          Forgot Password?
        </Typo>
      </AuthContainer>
    </ScreenWrapper>
  );
};

export default LoginScreen;
