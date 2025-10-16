import { AuthProvider, useAuth } from "@/context/auth-context";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export const unstable_settings = {
  initialRouteName: "index",
};

const SlotLayout = () => {
  const { session } = useAuth();
  const isLoggedIn = !!session;

  return (
    <SafeAreaView style={{ flex: 1 }}>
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
  );
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <SlotLayout />
    </AuthProvider>
  );
}
