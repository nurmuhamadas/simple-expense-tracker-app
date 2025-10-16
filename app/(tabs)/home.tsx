import Button from "@/components/button";
import ScreenWrapper from "@/components/screen-wrapper";
import Typo from "@/components/typo";
import { colors } from "@/constants/theme";
import { supabase } from "@/utils/supabase";
import { StyleSheet, Text } from "react-native";

const HomeScreen = () => {
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <ScreenWrapper>
      <Text>HomeScreen</Text>

      <Button onPress={() => handleLogout()}>
        <Typo color={colors.black}>Logout</Typo>
      </Button>
    </ScreenWrapper>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
