import { colors, spacingX, spacingY } from "@/constants/theme";
import useFetchData from "@/hooks/use-fetch-data";
import { getAllWalletQuery } from "@/services/wallet-service";
import { scale, verticalScale } from "@/utils/styling";
import { ImageBackground } from "expo-image";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  DotsThreeOutlineIcon,
} from "phosphor-react-native";
import { StyleSheet, View } from "react-native";
import Typo from "./typo";

const HomeCard = () => {
  const { loading, data } = useFetchData(getAllWalletQuery);

  const getTotals = () => {
    return data.reduce(
      (a, b) => ({
        balance: a.balance + b.amount,
        expense: a.expense + b.total_expense,
        income: a.income + b.total_income,
      }),
      {
        balance: 0,
        expense: 0,
        income: 0,
      }
    );
  };

  return (
    <ImageBackground
      source={require("../assets/images/card.png")}
      contentFit="contain"
      style={styles.bgImage}
    >
      <View style={styles.container}>
        <View>
          <View style={styles.totalBalanceRow}>
            <Typo size={17} fontWeight={"500"} color={colors.neutral800}>
              Total Balance
            </Typo>
            <DotsThreeOutlineIcon
              color={colors.black}
              size={verticalScale(23)}
              weight="fill"
            />
          </View>
          <Typo color={colors.black} size={30} fontWeight={"bold"}>
            ${loading ? "--.--" : getTotals().balance.toFixed(2)}
          </Typo>
        </View>

        <View style={styles.stats}>
          <View style={{ gap: verticalScale(5) }}>
            <View style={styles.incomeExpense}>
              <View style={styles.statsIcon}>
                <ArrowDownIcon
                  size={verticalScale(15)}
                  color={colors.black}
                  weight="bold"
                />
              </View>
              <Typo size={16} color={colors.neutral700} fontWeight={"500"}>
                Income
              </Typo>
            </View>

            <View style={{ alignSelf: "center" }}>
              <Typo size={17} color={colors.green} fontWeight={"600"}>
                ${loading ? "--.--" : getTotals().income.toFixed(2)}
              </Typo>
            </View>
          </View>
          <View style={{ gap: verticalScale(5) }}>
            <View style={styles.incomeExpense}>
              <View style={styles.statsIcon}>
                <ArrowUpIcon
                  size={verticalScale(15)}
                  color={colors.black}
                  weight="bold"
                />
              </View>
              <Typo size={16} color={colors.neutral700} fontWeight={"500"}>
                Expense
              </Typo>
            </View>

            <View style={{ alignSelf: "center" }}>
              <Typo size={17} color={colors.rose} fontWeight={"600"}>
                ${loading ? "--.--" : getTotals().expense.toFixed(2)}
              </Typo>
            </View>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default HomeCard;

const styles = StyleSheet.create({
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
