import { radius } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { getFilePath } from "@/services/image-service";
import { scale, verticalScale } from "@/utils/styling";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { UploadSimpleIcon, XCircleIcon } from "phosphor-react-native";
import { StyleSheet, TouchableOpacity, View, ViewStyle } from "react-native";
import { Typo } from "./typo";

interface ImageUploadProps {
  file?: { uri: string } | string | null;
  onSelect: (file: ImagePicker.ImagePickerAsset) => void;
  onClear: () => void;
  containerStyle?: ViewStyle;
  imageStyle?: ViewStyle;
  placeholder?: string;
}
export const ImageUpload = ({
  file = null,
  onSelect,
  onClear,
  containerStyle,
  imageStyle,
  placeholder = "",
}: ImageUploadProps) => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      onSelect(result.assets[0]);
    }
  };

  return (
    <View>
      {!file && (
        <TouchableOpacity
          style={[styles.container, containerStyle]}
          onPress={pickImage}
        >
          <UploadSimpleIcon color={colors.neutral200} />
          {placeholder && <Typo size={15}>{placeholder}</Typo>}
        </TouchableOpacity>
      )}

      {file && (
        <View style={[styles.image, imageStyle]}>
          <Image
            style={{ flex: 1 }}
            source={getFilePath(file)}
            contentFit="cover"
            transition={100}
          />
          <TouchableOpacity style={styles.deleteIcon} onPress={onClear}>
            <XCircleIcon
              size={verticalScale(24)}
              weight="fill"
              color={colors.neutral}
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
    container: {
      height: verticalScale(54),
      backgroundColor: colors.neutral700,
      borderRadius: radius._15,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: 10,
      borderWidth: 1,
      borderColor: colors.neutral50,
      borderStyle: "dashed",
    },
    image: {
      height: scale(150),
      width: scale(150),
      borderRadius: radius._15,
      borderCurve: "continuous",
      overflow: "hidden",
    },
    deleteIcon: {
      position: "absolute",
      top: verticalScale(6),
      right: verticalScale(6),
      shadowColor: colors.neutral1000,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 1,
      shadowRadius: 10,
    },
  });
