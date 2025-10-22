import { Typo } from "@/components";
import { radius, spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { expenseCategories, incomeCategory } from "@/features/transactions";
import { CategoryType, TransactionDataType } from "@/types/data";
import { formatDate, formatMoney } from "@/utils/formatter";
import { verticalScale } from "@/utils/styling";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface TransactionItemProps {
  item: TransactionDataType;
  index: number;
  onClick: (item: TransactionDataType) => void;
}
export const TransactionItem = ({
  item,
  index,
  onClick,
}: TransactionItemProps) => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  let category: CategoryType =
    item.type === "income"
      ? incomeCategory
      : expenseCategories[item.category as keyof typeof expenseCategories];

  return (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <TouchableOpacity style={styles.row} onPress={() => onClick(item)}>
        <View style={[styles.icon, { backgroundColor: category?.bgColor }]}>
          {category?.icon && (
            <category.icon
              size={verticalScale(25)}
              weight="fill"
              color={colors.white}
            />
          )}
        </View>

        <View style={styles.categoryDes}>
          <Typo size={16}>{category?.label}</Typo>
          <Typo
            size={12}
            color={colors.neutral400}
            textProps={{ numberOfLines: 1 }}
          >
            {item.description}
          </Typo>
        </View>

        <View style={styles.amountDate}>
          <Typo
            fontWeight={"500"}
            color={item.type === "income" ? colors.primary : colors.rose}
          >
            {item.type === "income" ? "+" : "-"}
            {formatMoney(item.amount, "en")}
          </Typo>
          <Typo size={13} color={colors.neutral400}>
            {formatDate(item.date)}
          </Typo>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: spacingX._12,
      marginBottom: spacingY._12,

      backgroundColor: colors.neutral800,
      padding: spacingX._10,
      paddingHorizontal: spacingY._10,
      borderRadius: radius._17,
    },
    icon: {
      height: verticalScale(44),
      aspectRatio: 1,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: radius._12,
      borderCurve: "continuous",
    },
    categoryDes: {
      flex: 1,
      gap: 2.5,
    },
    amountDate: {
      alignItems: "flex-end",
      gap: 3,
    },
  });
