import { ThemeProvider } from "@/context/theme-context";
import { AuthProvider, useAuth } from "@/features/auth";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export const unstable_settings = {
  initialRouteName: "index",
};

const SlotLayout = () => {
  const { isLoggedIn } = useAuth();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar animated={true} barStyle={"light-content"} />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Protected guard={isLoggedIn}>
            <Stack.Screen name="(modals)" />
            <Stack.Screen name="(tabs)" />
          </Stack.Protected>
          <Stack.Protected guard={!isLoggedIn}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
        </Stack>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SlotLayout />
      </AuthProvider>
    </ThemeProvider>
  );
}
