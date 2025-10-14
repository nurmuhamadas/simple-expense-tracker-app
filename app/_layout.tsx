import { AuthProvider } from "@/context/auth-context";
import { Slot } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const SlotLayout = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Slot />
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
