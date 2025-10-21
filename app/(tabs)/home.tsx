import { FloatingButton, ScreenWrapper, Typo } from "@/components";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/features/auth/context/auth-context";
import {
  HomeCard,
  TransactionList,
  useRecentTransactions,
} from "@/features/transactions";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { MagnifyingGlassIcon, PlusIcon } from "phosphor-react-native";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

const HomeScreen = () => {
  const router = useRouter();

  const { user } = useAuth();

  const { loading, data } = useRecentTransactions();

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

          <TransactionList
            data={data}
            title="Recent Transactions"
            loading={loading}
            emptyListMessage="No transaction added."
          />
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

const styles = StyleSheet.create({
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
