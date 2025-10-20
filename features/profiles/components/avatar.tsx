import { colors } from "@/constants/theme";
import { getProfileImage } from "@/services/image-service";
import { verticalScale } from "@/utils/styling";
import { Image } from "expo-image";
import { StyleSheet } from "react-native";

interface ProfileAvatarProps {
  imageSrc?: string;
}
export const ProfileAvatar = ({ imageSrc }: ProfileAvatarProps) => {
  return (
    <Image
      source={getProfileImage(imageSrc)}
      style={styles.avatar}
      contentFit="cover"
      transition={100}
    />
  );
};

const styles = StyleSheet.create({
  avatar: {
    alignSelf: "center",
    backgroundColor: colors.neutral300,
    height: verticalScale(135),
    width: verticalScale(135),
    borderRadius: 200,
  },
});
