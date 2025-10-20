import {
  BackButton,
  FormContainer,
  FormImageUpload,
  FormInput,
  Header,
  ModalWrapper,
} from "@/components";
import { STORAGE_FOLDERS } from "@/constants/supabase";
import { spacingY } from "@/constants/theme";
import { uploadImage } from "@/services/image-service";
import {
  createWallet,
  deleteWallet,
  updateWallet,
} from "@/services/wallet-service";
import { commonStyles } from "@/styles/common.styles";
import { CreateWalletDataType, UpdateWalletDataType } from "@/types/data";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, View } from "react-native";

const WalletsModal = () => {
  const router = useRouter();
  const oldData = useLocalSearchParams<{
    name?: string;
    image_url?: string;
    id?: string;
  }>();

  const isUpdate = !!oldData.id;

  const [wallet, setWallet] = useState<CreateWalletDataType>({
    name: "",
    image_url: "",
  });

  const handleCreateWallet = async ({
    image_url,
    name,
  }: CreateWalletDataType) => {
    if (!name.trim() || !image_url) return "Please fill in all the fields";

    const imageRes = await uploadImage(image_url, STORAGE_FOLDERS.wallets);

    if (!imageRes.success) {
      return imageRes.message;
    }

    const res = await createWallet({ name, image_url: imageRes.data });

    if (!res.success) {
      return res.message;
    }
  };

  const handleUpdateWallet = async ({
    id,
    image_url,
    name,
  }: UpdateWalletDataType) => {
    if (!name.trim() || !image_url) return "Please fill in all the fields";

    let newImageUrl = oldData.image_url!;
    if (oldData.image_url !== image_url) {
      const imageRes = await uploadImage(image_url, STORAGE_FOLDERS.wallets);

      if (!imageRes.success) {
        return imageRes.message;
      }

      newImageUrl = imageRes.data;
    }

    const res = await updateWallet({ id, name, image_url: newImageUrl });

    if (!res.success) {
      return res.message;
    }
  };

  const handleSubmit = async () => {
    const { name, image_url } = wallet;

    let error: string | undefined = undefined;

    if (isUpdate) {
      error = await handleUpdateWallet({
        id: Number(oldData.id!),
        name,
        image_url,
      });
    } else {
      error = await handleCreateWallet({ name, image_url });
    }

    if (error) {
      Alert.alert(isUpdate ? "Update Wallet" : "Create Wallet", error);
    } else {
      router.back();
    }
  };

  const handleDelete = async () => {
    if (!oldData.id) return;

    const res = await deleteWallet(Number(oldData.id));
    if (!res.success) {
      Alert.alert("Delete Wallet", res.message);
    }

    router.back();
  };

  useEffect(() => {
    if (isUpdate) {
      setWallet({ name: oldData.name!, image_url: oldData.image_url! });
    }
  }, [isUpdate, oldData.name, oldData.image_url]);

  return (
    <ModalWrapper>
      <FormContainer
        isUpdate={isUpdate}
        onDelete={handleDelete}
        onSubmit={handleSubmit}
        confirmDeleteMessage="Are you sure you want to delete this wallet?\nAll transactions related will be deleted as well."
      >
        <View style={commonStyles.container}>
          <Header
            title={isUpdate ? "Update Wallet" : "New Wallet"}
            leftIcon={<BackButton />}
            style={{
              marginBottom: spacingY._10,
            }}
          />

          <ScrollView contentContainerStyle={commonStyles.form}>
            <FormInput
              label="Wallet Name"
              value={wallet.name}
              onChange={(value) => setWallet({ ...wallet, name: value })}
            />
            <FormImageUpload
              label="Wallet Icon"
              image={wallet.image_url || undefined}
              onClear={() => setWallet({ ...wallet, image_url: "" })}
              onImageChange={(image) =>
                setWallet({ ...wallet, image_url: image })
              }
            />
          </ScrollView>
        </View>
      </FormContainer>
    </ModalWrapper>
  );
};

export default WalletsModal;
