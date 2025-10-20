import {
  BackButton,
  FormContainer,
  FormInput,
  Header,
  ModalWrapper,
} from "@/components";
import { STORAGE_FOLDERS } from "@/constants/supabase";
import { colors, spacingY } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { ProfileAvatar } from "@/features/profiles";
import { uploadImage } from "@/services/image-service";
import { updateUser } from "@/services/user-service";
import { commonStyles } from "@/styles/common.styles";
import { UpdateUserDataType } from "@/types/data";
import { verticalScale } from "@/utils/styling";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { PencilIcon } from "phosphor-react-native";
import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const ProfileModal = () => {
  const router = useRouter();

  const { user, updateUserData } = useAuth();

  const [userData, setUserData] = useState<UpdateUserDataType>({
    name: "",
    image_url: "",
  });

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
      router.back();
    }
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
      <FormContainer
        isUpdate={false}
        onSubmit={handleSubmit}
        createButtonLabel="Update"
      >
        <View style={commonStyles.container}>
          <Header
            title="Update Profile"
            leftIcon={<BackButton />}
            style={{
              marginBottom: spacingY._10,
            }}
          />

          <ScrollView contentContainerStyle={commonStyles.form}>
            <View style={styles.avatarContainer}>
              <ProfileAvatar imageSrc={user?.image_url || undefined} />

              <TouchableOpacity style={styles.editIcon} onPress={pickImage}>
                <PencilIcon
                  size={verticalScale(20)}
                  color={colors.neutral800}
                />
              </TouchableOpacity>
            </View>

            <FormInput
              label="Name"
              value={userData.name}
              onChange={(value) => setUserData({ ...userData, name: value })}
            />
          </ScrollView>
        </View>
      </FormContainer>
    </ModalWrapper>
  );
};

export default ProfileModal;

const styles = StyleSheet.create({
  avatarContainer: {
    position: "relative",
    alignSelf: "center",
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
});
