import { Loading, Typo } from "@/components";
import { spacingY } from "@/constants/theme";
import { useTheme } from "@/context/theme-context";
import { TransactionDataType } from "@/types/data";
import { verticalScale } from "@/utils/styling";
import { FlashList } from "@shopify/flash-list";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { TransactionItem } from "./transaction-item";

interface TransactionListProps {
  data: TransactionDataType[];
  title?: string;
  loading?: boolean;
  emptyListMessage?: string;
}
export const TransactionList = ({
  data = [],
  title,
  loading,
  emptyListMessage,
}: TransactionListProps) => {
  const router = useRouter();

  const { colors } = useTheme();

  const handleClick = (item: TransactionDataType) => {
    router.push({
      pathname: "/transaction-modal",
      params: { ...item },
    });
  };

  return (
    <View style={styles.container}>
      {title && (
        <Typo size={20} fontWeight={"500"}>
          {title}
        </Typo>
      )}

      <View style={styles.list}>
        <FlashList
          data={data}
          renderItem={({ item, index }) => (
            <TransactionItem index={index} item={item} onClick={handleClick} />
          )}
        />
      </View>

      {!loading && data.length === 0 && (
        <Typo
          size={15}
          color={colors.neutral400}
          style={{ textAlign: "center", marginTop: spacingY._15 }}
        >
          {emptyListMessage}
        </Typo>
      )}

      {loading && (
        <View style={{ top: verticalScale(100) }}>
          <Loading />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacingY._7,
  },
  list: {
    minHeight: 3,
  },
});
