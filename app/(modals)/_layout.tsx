import { Stack } from "expo-router";

const ModalsLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="wallets-modal"
        options={{ presentation: "modal", animation: "slide_from_bottom" }}
      />
      <Stack.Screen
        name="profile-modal"
        options={{ presentation: "modal", animation: "slide_from_bottom" }}
      />
      <Stack.Screen
        name="transaction-modal"
        options={{ presentation: "modal", animation: "slide_from_bottom" }}
      />
    </Stack>
  );
};

export default ModalsLayout;
