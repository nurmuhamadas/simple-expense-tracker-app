import { Typo } from "@/components";
import { darkColors, spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { useGetWalletTotals } from "@/features/wallets";
import { formatMoney } from "@/utils/formatter";
import { scale, verticalScale } from "@/utils/styling";
import { ImageBackground } from "expo-image";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  DotsThreeOutlineIcon,
} from "phosphor-react-native";
import { StyleSheet, View } from "react-native";

export const HomeCard = () => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  const { loading, data: totals } = useGetWalletTotals();

  return (
    <ImageBackground
      source={require("../../../assets/images/card.png")}
      contentFit="contain"
      style={styles.bgImage}
    >
      <View style={styles.container}>
        <View>
          <View style={styles.totalBalanceRow}>
            <Typo size={17} fontWeight={"500"} color={darkColors.neutral800}>
              Total Balance
            </Typo>
            <DotsThreeOutlineIcon
              color={darkColors.neutral1000}
              size={verticalScale(23)}
              weight="fill"
            />
          </View>
          <Typo color={darkColors.neutral1000} size={30} fontWeight={"bold"}>
            {loading ? "--.--" : formatMoney(totals.balance, "en")}
          </Typo>
        </View>

        <View style={styles.stats}>
          <View style={{ gap: verticalScale(5) }}>
            <View style={styles.incomeExpense}>
              <View style={styles.statsIcon}>
                <ArrowDownIcon
                  size={verticalScale(15)}
                  color={colors.neutral1000}
                  weight="bold"
                />
              </View>
              <Typo size={16} color={colors.neutral700} fontWeight={"500"}>
                Income
              </Typo>
            </View>

            <View style={{ alignSelf: "center" }}>
              <Typo size={17} color={colors.green} fontWeight={"600"}>
                {loading ? "--.--" : formatMoney(totals.income, "en")}
              </Typo>
            </View>
          </View>
          <View style={{ gap: verticalScale(5) }}>
            <View style={styles.incomeExpense}>
              <View style={styles.statsIcon}>
                <ArrowUpIcon
                  size={verticalScale(15)}
                  color={colors.neutral1000}
                  weight="bold"
                />
              </View>
              <Typo size={16} color={colors.neutral700} fontWeight={"500"}>
                Expense
              </Typo>
            </View>

            <View style={{ alignSelf: "center" }}>
              <Typo size={17} color={colors.rose} fontWeight={"600"}>
                {loading ? "--.--" : formatMoney(totals.expense, "en")}
              </Typo>
            </View>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default HomeCard;

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    bgImage: {
      height: scale(210),
      width: "100%",
    },
    container: {
      padding: spacingX._20,
      paddingHorizontal: scale(23),
      height: "87%",
      width: "100%",
      justifyContent: "space-between",
    },
    totalBalanceRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: spacingY._5,
    },
    stats: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    statsIcon: {
      backgroundColor: colors.neutral350,
      padding: spacingY._5,
      borderRadius: 50,
    },
    incomeExpense: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacingY._7,
    },
  });
