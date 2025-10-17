import BackButton from "@/components/back-button";
import Button from "@/components/button";
import Header from "@/components/header";
import Input from "@/components/input";
import ModalWrapper from "@/components/modal-wrapper";
import Typo from "@/components/typo";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { uploadImage } from "@/services/image-service";
import { CreateWalletDataType, UpdateWalletDataType } from "@/types/data";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";

import ImageUpload from "@/components/image-upload";
import { STORAGE_FOLDERS } from "@/constants/supabase";
import {
  createWallet,
  deleteWallet,
  updateWallet,
} from "@/services/wallet-service";
import { scale, verticalScale } from "@/utils/styling";
import { useLocalSearchParams, useRouter } from "expo-router";
import { TrashIcon } from "phosphor-react-native";

const WalletsModal = () => {
  const router = useRouter();
  const oldData = useLocalSearchParams<{
    name?: string;
    image_url?: string;
    id?: string;
  }>();

  const isUpdate = !!oldData.id && !!oldData.name && !!oldData.image_url;

  const [wallet, setWallet] = useState<CreateWalletDataType>({
    name: "",
    image_url: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCreateWallet = async ({
    image_url,
    name,
  }: CreateWalletDataType) => {
    if (isUpdate || !name || !image_url) return;

    const imageRes = await uploadImage(image_url, STORAGE_FOLDERS.wallets);

    if (!imageRes.success) {
      Alert.alert("Create Wallet", imageRes.message);
      return;
    }

    const res = await createWallet({ name, image_url: imageRes.data });

    if (!res.success) {
      Alert.alert("Create Wallet", res.message);
    }
  };

  const handleUpdateWallet = async ({
    id,
    image_url,
    name,
  }: UpdateWalletDataType) => {
    if (!isUpdate || !name || !image_url) return;

    let newImageUrl = oldData.image_url!;
    if (oldData.image_url !== image_url) {
      const imageRes = await uploadImage(image_url, STORAGE_FOLDERS.wallets);

      if (!imageRes.success) {
        Alert.alert("Update Wallet", imageRes.message);
        return;
      }

      newImageUrl = imageRes.data;
    }

    const res = await updateWallet({ id, name, image_url: newImageUrl });

    if (!res.success) {
      Alert.alert("Update Wallet", res.message);
    }
  };

  const handleSubmit = async () => {
    const { name, image_url } = wallet;

    if (!name.trim() || !image_url) {
      Alert.alert("Create Wallet", "Please fill in all the fields");
      return;
    }

    setIsLoading(true);

    if (isUpdate) {
      await handleUpdateWallet({ id: Number(oldData.id!), name, image_url });
    } else {
      await handleCreateWallet({ name, image_url });
    }

    router.back();
    setIsLoading(false);
  };

  const handleDelete = async () => {
    if (!oldData.id) return;

    setIsDeleting(true);

    const res = await deleteWallet(Number(oldData.id));

    if (!res.success) {
      Alert.alert("Delete Wallet", res.message);
    }

    setIsDeleting(false);
    router.back();
  };

  const showDeleteAlert = () => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this wallet?\nAll transactions related will be deleted as well.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: handleDelete,
          style: "destructive",
        },
      ]
    );
  };

  useEffect(() => {
    if (isUpdate) {
      setWallet({ name: oldData.name!, image_url: oldData.image_url! });
    }
  }, [isUpdate, oldData.name, oldData.image_url]);

  return (
    <ModalWrapper>
      <View style={styles.container}>
        <Header
          title={isUpdate ? "Update Wallet" : "New Wallet"}
          leftIcon={<BackButton />}
          style={{
            marginBottom: spacingY._10,
          }}
        />

        <ScrollView style={styles.form}>
          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>Wallet Name</Typo>
            <Input
              placeholder="Salary"
              value={wallet.name}
              onChangeText={(value) => setWallet({ ...wallet, name: value })}
            />
          </View>
          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>Wallet Icon</Typo>
            <ImageUpload
              placeholder="Upload Image"
              file={wallet.image_url}
              onClear={() => setWallet({ ...wallet, image_url: "" })}
              onSelect={(file) => setWallet({ ...wallet, image_url: file.uri })}
            />
          </View>
        </ScrollView>
      </View>

      <View style={styles.footer}>
        {isUpdate && (
          <Button
            onPress={showDeleteAlert}
            loading={isDeleting}
            disabled={isLoading}
            style={{
              backgroundColor: colors.rose,
              paddingHorizontal: spacingX._15,
            }}
          >
            <TrashIcon
              size={verticalScale(24)}
              weight="bold"
              color={colors.white}
            />
          </Button>
        )}
        <Button
          loading={isLoading}
          disabled={isDeleting}
          onPress={handleSubmit}
          style={{ flex: 1 }}
        >
          <Typo color={colors.black} fontWeight={"700"}>
            {isUpdate ? "Update Wallet" : "Add Wallet"}
          </Typo>
        </Button>
      </View>
    </ModalWrapper>
  );
};

export default WalletsModal;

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
    marginBottom: spacingY._15,
  },
});
