import { Typo } from "@/components";
import { radius, spacingX } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { WalletDataType } from "@/types/data";
import { formatMoney } from "@/utils/formatter";
import { verticalScale } from "@/utils/styling";
import { Image } from "expo-image";
import { Router } from "expo-router";
import { CaretRightIcon } from "phosphor-react-native";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface WalletListItemProps {
  item: WalletDataType;
  index: number;
  router: Router;
}
export const WalletListItem = ({
  index,
  item,
  router,
}: WalletListItemProps) => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  const openWallet = () => {
    router.push({
      pathname: "/wallets-modal",
      params: { id: item.id, name: item.name, image_url: item.image_url },
    });
  };

  return (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <TouchableOpacity style={styles.container} onPress={openWallet}>
        <View style={styles.imageContainer}>
          <Image
            style={{ flex: 1 }}
            source={item.image_url}
            contentFit="cover"
            transition={100}
          />
        </View>
        <View style={styles.nameContainer}>
          <Typo size={16}>{item.name}</Typo>
          <Typo size={14} color={colors.neutral400}>
            {item.amount < 0 ? "-" : ""}
            {formatMoney(Math.abs(item.amount), "en")}
          </Typo>
        </View>

        <CaretRightIcon
          size={verticalScale(20)}
          weight="bold"
          color={colors.neutral}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: verticalScale(17),
    },
    imageContainer: {
      height: verticalScale(45),
      width: verticalScale(45),
      borderWidth: 1,
      borderColor: colors.neutral600,
      borderRadius: radius._12,
      borderCurve: "continuous",
      overflow: "hidden",
    },
    nameContainer: {
      flex: 1,
      gap: 2,
      marginLeft: spacingX._10,
    },
  });
