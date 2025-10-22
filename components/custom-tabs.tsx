import { spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { verticalScale } from "@/utils/styling";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import {
  ChartBarIcon,
  HouseIcon,
  UserIcon,
  WalletIcon,
} from "phosphor-react-native";
import { JSX } from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";

export const CustomTabs = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  const tabBarIcons: Record<string, (focused: boolean) => JSX.Element> = {
    home: (focused: boolean) => (
      <HouseIcon
        size={verticalScale(30)}
        weight={focused ? "fill" : "regular"}
        color={focused ? colors.primary : colors.neutral400}
      />
    ),
    statistics: (focused: boolean) => (
      <ChartBarIcon
        size={verticalScale(30)}
        weight={focused ? "fill" : "regular"}
        color={focused ? colors.primary : colors.neutral400}
      />
    ),
    wallets: (focused: boolean) => (
      <WalletIcon
        size={verticalScale(30)}
        weight={focused ? "fill" : "regular"}
        color={focused ? colors.primary : colors.neutral400}
      />
    ),
    profile: (focused: boolean) => (
      <UserIcon
        size={verticalScale(30)}
        weight={focused ? "fill" : "regular"}
        color={focused ? colors.primary : colors.neutral400}
      />
    ),
  };
  return (
    <View style={styles.tabBarContainer}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            // href={buildHref(route.name, route.params)}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabBarItem}
          >
            {tabBarIcons[route.name]?.(isFocused)}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    tabBarContainer: {
      flexDirection: "row",
      width: "100%",
      height: Platform.OS === "ios" ? verticalScale(73) : verticalScale(55),
      backgroundColor: colors.neutral800,
      justifyContent: "space-around",
      alignItems: "center",
      borderTopColor: colors.neutral700,
      borderTopWidth: 1,
    },
    tabBarItem: {
      marginBottom: Platform.OS === "ios" ? spacingY._10 : spacingY._5,
      justifyContent: "center",
      alignItems: "center",
    },
  });
