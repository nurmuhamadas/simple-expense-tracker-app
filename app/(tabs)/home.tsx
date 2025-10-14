import Button from "@/components/button";
import Typo from "@/components/typo";
import { colors } from "@/constants/theme";
import { supabase } from "@/utils/supabase";
import { StyleSheet, Text, View } from "react-native";

const HomeScreen = () => {
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };
  return (
    <View>
      <Text>HomeScreen</Text>

      <Button onPress={() => handleLogout()}>
        <Typo color={colors.black}>Logout</Typo>
      </Button>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
