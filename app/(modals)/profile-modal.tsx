import {
  BackButton,
  FormContainer,
  FormInput,
  Header,
  ModalWrapper,
} from "@/components";
import { colors, spacingY } from "@/constants/theme";
import { useAuth } from "@/features/auth/context/auth-context";
import {
  ProfileAvatar,
  updateUserAction,
  UpdateUserEntityType,
} from "@/features/profiles";
import { commonStyles } from "@/styles/common.styles";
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

  const { user, updateUser } = useAuth();

  const [userData, setUserData] = useState<UpdateUserEntityType>({
    name: "",
  });

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setUserData({ ...userData, imageUri: result.assets[0].uri });
    }
  };

  const handleSubmit = async () => {
    const response = await updateUserAction(userData);

    if (!response.success) {
      Alert.alert("Update Profile", response.message);
    } else {
      updateUser(response.data);
      router.back();
    }
  };

  useEffect(() => {
    if (user) {
      setUserData({
        name: user.name || "",
        imageUri: user.imageUrl,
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
              <ProfileAvatar imageSrc={userData?.imageUri || undefined} />

              <TouchableOpacity style={styles.editIcon} onPress={pickImage}>
                <PencilIcon
                  size={verticalScale(20)}
                  color={colors.neutral800}
                />
              </TouchableOpacity>
            </View>

            <FormInput
              label="Name"
              value={userData.name || ""}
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
