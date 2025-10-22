import { Header, ScreenWrapper, Typo } from "@/components";
import { darkColors, radius, spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { useAuth } from "@/features/auth";
import { ProfileAvatar } from "@/features/profiles";
import { commonStyles } from "@/styles/common.styles";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import {
  CaretRightIcon,
  LockIcon,
  MoonStarsIcon,
  PowerIcon,
  UserIcon,
} from "phosphor-react-native";
import { Alert, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

type AccountOptionType = {
  title: string;
  icon: React.ReactNode;
  bgColor: string;
  routeName?: string;
};

const ProfileScreen = () => {
  const router = useRouter();

  const { user, signOut } = useAuth();
  const { colors, toggleTheme } = useTheme();

  const styles = getStyles(colors);

  const accountOptions: AccountOptionType[] = [
    {
      title: "Profile",
      icon: <UserIcon size={26} color={colors.white} weight="fill" />,
      routeName: "/(modals)/profile-modal",
      bgColor: "#6366f1",
    },
    {
      title: "Switch Theme",
      icon: <MoonStarsIcon size={26} color={colors.white} weight="fill" />,
      // routeName: "/(modals)/profileModal",
      bgColor: "#059669",
    },
    {
      title: "Privacy Policy",
      icon: <LockIcon size={26} color={colors.white} weight="fill" />,
      // routeName: "/(modals)/profileModal",
      bgColor: darkColors.neutral600,
    },
    {
      title: "Logout",
      icon: <PowerIcon size={26} color={colors.white} weight="fill" />,
      // routeName: "/(modals)/profileModal",
      bgColor: "#e11d48",
    },
  ];

  const showLogoutAlert = () => {
    Alert.alert("Confirm", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        onPress: () => signOut(),
        style: "destructive",
      },
    ]);
  };

  const handlePress = async (item: AccountOptionType) => {
    if (item.title === "Logout") {
      showLogoutAlert();
      return;
    }

    if (item.title === "Switch Theme") {
      toggleTheme();
    }

    if (item.routeName) {
      router.push(item.routeName as any);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Header title="Profile" style={{ marginVertical: spacingY._10 }} />

        <View style={styles.userInfo}>
          <ProfileAvatar imageSrc={user?.imageUrl || undefined} />

          <View style={styles.nameContainer}>
            <Typo
              size={24}
              fontWeight={"600"}
              color={colors.neutral100}
              style={{ textAlign: "center" }}
            >
              {user?.name}
            </Typo>
            <Typo
              size={15}
              color={colors.neutral400}
              style={{ textAlign: "center" }}
            >
              {user?.email}
            </Typo>
          </View>
        </View>

        <View style={styles.accountOptions}>
          {accountOptions.map((item, index) => {
            return (
              <Animated.View
                key={item.title}
                entering={FadeInDown.delay(index * 50)}
                style={styles.listItem}
              >
                <TouchableOpacity
                  style={commonStyles.flexRow}
                  onPress={() => handlePress(item)}
                >
                  <View
                    style={[
                      styles.listIcon,
                      {
                        backgroundColor: item?.bgColor,
                      },
                    ]}
                  >
                    {item.icon}
                  </View>
                  <Typo size={16} style={{ flex: 1 }}>
                    {item.title}
                  </Typo>
                  <CaretRightIcon
                    size={verticalScale(20)}
                    weight="bold"
                    color={colors.neutral}
                  />
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default ProfileScreen;

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: spacingX._20,
    },
    userInfo: {
      marginTop: verticalScale(30),
      alignItems: "center",
      gap: spacingY._15,
    },
    nameContainer: {
      gap: verticalScale(4),
      alignItems: "center",
    },
    listIcon: {
      height: verticalScale(44),
      width: verticalScale(44),
      backgroundColor: colors.neutral500,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius._15,
      borderCurve: "continuous",
    },
    listItem: {
      marginBottom: verticalScale(17),
    },
    accountOptions: {
      marginTop: spacingY._35,
    },
  });
