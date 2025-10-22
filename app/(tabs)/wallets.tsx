import { Loading, ScreenWrapper, Typo } from "@/components";
import { radius, spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { WalletListItem, useGetWallets } from "@/features/wallets";
import { commonStyles } from "@/styles/common.styles";
import { formatMoney } from "@/utils/formatter";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import { PlusCircleIcon } from "phosphor-react-native";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

const WalletsScreen = () => {
  const router = useRouter();

  const { colors } = useTheme();

  const styles = getStyles(colors);

  const { loading, data } = useGetWallets();

  const getTotalBalance = () => {
    return data.map((wallet) => wallet.amount).reduce((a, b) => a + b, 0);
  };

  return (
    <ScreenWrapper style={{ backgroundColor: colors.neutral1000 }}>
      <View style={styles.container}>
        <View style={styles.balanceView}>
          <View style={{ alignItems: "center" }}>
            <Typo size={45} fontWeight={"500"}>
              {formatMoney(getTotalBalance(), "en")}
            </Typo>
            <Typo size={16} color={colors.neutral300}>
              Total Balance
            </Typo>
          </View>
        </View>

        <View style={styles.wallets}>
          <View
            style={[commonStyles.flexRow, { justifyContent: "space-between" }]}
          >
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

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "space-between",
    },
    balanceView: {
      height: verticalScale(160),
      backgroundColor: colors.neutral1000,
      justifyContent: "center",
      alignItems: "center",
    },
    wallets: {
      flex: 1,
      backgroundColor: colors.neutral900,
      borderTopRightRadius: radius._30,
      borderTopLeftRadius: radius._30,
      borderCurve: "continuous",
      padding: spacingX._20,
      paddingTop: spacingY._25,
    },
    listStyle: {
      paddingVertical: spacingY._25,
      paddingTop: spacingY._15,
    },
  });
