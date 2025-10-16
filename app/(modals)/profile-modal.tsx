import BackButton from "@/components/back-button";
import Button from "@/components/button";
import Header from "@/components/header";
import Input from "@/components/input";
import ModalWrapper from "@/components/modal-wrapper";
import Typo from "@/components/typo";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { getProfileImage, uploadImage } from "@/services/image-service";
import { updateUser } from "@/services/user-service";
import { UpdateUserDataType } from "@/types/data";
import { scale, verticalScale } from "@/utils/styling";
import { Image } from "expo-image";
import { PencilIcon } from "phosphor-react-native";
import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { STORAGE_FOLDERS } from "@/constants/supabase";
import * as ImagePicker from "expo-image-picker";

const ProfileModal = () => {
  const { user, updateUserData } = useAuth();

  const [userData, setUserData] = useState<UpdateUserDataType>({
    name: "",
    image_url: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setUserData({ ...userData, image_url: result.assets[0].uri });
    }
  };

  const handleSubmit = async () => {
    const { name, image_url } = userData;

    if (!name.trim()) {
      Alert.alert("Update Profile", "Please fill in all the fields");
      return;
    }

    setIsLoading(true);

    let newImageUrl: string | undefined;
    if (image_url) {
      const imageRes = await uploadImage(image_url, STORAGE_FOLDERS.profile);

      if (!imageRes.success) {
        Alert.alert("Update Profile", imageRes.message);
        return;
      } else {
        newImageUrl = imageRes.data;
      }
    }

    const res = await updateUser({ name, image_url: newImageUrl });

    if (!res.success) {
      Alert.alert("Update Profile", res.message);
    } else {
      updateUserData();
    }

    setIsLoading(false);
  };

  useEffect(() => {
    if (user) {
      setUserData({
        name: user.name || "",
        image_url: user.image_url || null,
      });
    }
  }, [user]);

  return (
    <ModalWrapper>
      <View style={styles.container}>
        <Header
          title="Update Profile"
          leftIcon={<BackButton />}
          style={{
            marginBottom: spacingY._10,
          }}
        />

        <ScrollView style={styles.form}>
          <View style={styles.avatarContainer}>
            <Image
              style={styles.avatar}
              source={getProfileImage(userData.image_url)}
              contentFit="cover"
              transition={100}
            />

            <TouchableOpacity style={styles.editIcon} onPress={pickImage}>
              <PencilIcon size={verticalScale(20)} color={colors.neutral800} />
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>Name</Typo>
            <Input
              placeholder="Name"
              value={userData.name}
              onChangeText={(value) =>
                setUserData({ ...userData, name: value })
              }
            />
          </View>
        </ScrollView>
      </View>

      <View style={styles.footer}>
        <Button loading={isLoading} onPress={handleSubmit} style={{ flex: 1 }}>
          <Typo color={colors.black} fontWeight={"700"}>
            Update
          </Typo>
        </Button>
      </View>
    </ModalWrapper>
  );
};

export default ProfileModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: spacingX._20,
  },
  footer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: spacingX._20,
    gap: scale(12),
    paddingTop: spacingY._15,
    borderTopColor: colors.neutral700,
    marginBottom: spacingY._5,
    borderTopWidth: 1,
  },
  form: {
    gap: spacingY._30,
    marginTop: spacingY._15,
  },
  avatarContainer: {
    position: "relative",
    alignSelf: "center",
  },
  avatar: {
    alignSelf: "center",
    backgroundColor: colors.neutral300,
    height: verticalScale(135),
    width: verticalScale(135),
    borderRadius: 200,
    borderWidth: 1,
    borderColor: colors.neutral500,
  },
  editIcon: {
    position: "absolute",
    bottom: spacingY._5,
    right: spacingY._7,
    borderRadius: 100,
    backgroundColor: colors.neutral100,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
    padding: spacingY._7,
  },
  inputContainer: {
    gap: spacingY._10,
  },
});
