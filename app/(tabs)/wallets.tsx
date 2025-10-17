import Loading from "@/components/loading";
import ScreenWrapper from "@/components/screen-wrapper";
import Typo from "@/components/typo";
import WalletListItem from "@/components/wallet-list-item";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import useFetchData from "@/hooks/use-fetch-data";
import { getAllWalletQuery } from "@/services/wallet-service";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { PlusCircleIcon } from "phosphor-react-native";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

const WalletsScreen = () => {
  const router = useRouter();

  const { loading, data } = useFetchData(getAllWalletQuery);

  const getTotalBalance = () => {
    return data.map((wallet) => wallet.amount).reduce((a, b) => a + b, 0);
  };

  return (
    <ScreenWrapper style={{ backgroundColor: colors.black }}>
      <View style={styles.container}>
        <View style={styles.balanceView}>
          <View style={{ alignItems: "center" }}>
            <Typo size={45} fontWeight={"500"}>
              ${getTotalBalance()?.toFixed(2)}
            </Typo>
            <Typo size={16} color={colors.neutral300}>
              Total Balance
            </Typo>
          </View>
        </View>

        <View style={styles.wallets}>
          <View style={styles.flewRow}>
            <Typo size={20} fontWeight={"500"}>
              My Wallets
            </Typo>
            <TouchableOpacity onPress={() => router.push("/wallets-modal")}>
              <PlusCircleIcon
                weight="fill"
                color={colors.primary}
                size={verticalScale(33)}
              />
            </TouchableOpacity>
          </View>

          {loading && <Loading />}

          {!loading && (
            <FlatList
              data={data}
              renderItem={({ item, index }) => (
                <WalletListItem item={item} index={index} router={router} />
              )}
              contentContainerStyle={styles.listStyle}
            />
          )}
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default WalletsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  balanceView: {
    height: verticalScale(160),
    backgroundColor: colors.black,
    justifyContent: "center",
    alignItems: "center",
  },
  flewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacingY._10,
  },
  wallets: {
    flex: 1,
    backgroundColor: colors.neutral900,
    borderTopRightRadius: radius._30,
    borderTopLeftRadius: radius._30,
    padding: spacingX._20,
    paddingTop: spacingY._25,
  },
  listStyle: {
    paddingVertical: spacingY._25,
    paddingTop: spacingY._15,
  },
});
