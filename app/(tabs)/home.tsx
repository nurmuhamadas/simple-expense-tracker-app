import { FloatingButton, ScreenWrapper, Typo } from "@/components";
import { spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { useAuth } from "@/features/auth";
import { HomeCard } from "@/features/transactions";
import RecentTransactions from "@/features/transactions/components/recent-transactions";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { MagnifyingGlassIcon, PlusIcon } from "phosphor-react-native";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

const HomeScreen = () => {
  const router = useRouter();

  const { user } = useAuth();
  const { colors } = useTheme();

  const styles = getStyles(colors);

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={{ gap: 4 }}>
            <Typo size={16} color={colors.neutral400}>
              Hello,
            </Typo>
            <Typo size={20} fontWeight={"500"}>
              {user?.name}
            </Typo>
          </View>
          <TouchableOpacity style={styles.searchIcon}>
            <MagnifyingGlassIcon
              size={verticalScale(22)}
              color={colors.neutral200}
              weight="bold"
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollViewStyle}
          showsVerticalScrollIndicator={false}
        >
          <HomeCard />

          <RecentTransactions userId={user?.id} />
        </ScrollView>

        <FloatingButton
          icon={PlusIcon}
          onPress={() => router.push("/transaction-modal")}
        />
      </View>
    </ScreenWrapper>
  );
};

export default HomeScreen;

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: spacingX._20,
      marginTop: verticalScale(8),
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: spacingX._20,
      paddingBottom: spacingY._10,
    },
    searchIcon: {
      backgroundColor: colors.neutral700,
      padding: spacingX._10,
      borderRadius: 50,
    },
    scrollViewStyle: {
      marginTop: spacingY._10,
      paddingBottom: verticalScale(100),
      gap: spacingY._25,
    },
  });
