import {
  BackButton,
  FormContainer,
  FormImageUpload,
  FormInput,
  Header,
  ModalWrapper,
} from "@/components";
import { spacingY } from "@/constants/theme";
import {
  createWalletAction,
  CreateWalletEntityType,
  deleteWalletAction,
  updateWalletAction,
} from "@/features/wallets";
import { commonStyles } from "@/styles/common.styles";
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

  const [wallet, setWallet] = useState<CreateWalletEntityType>({
    name: "",
    walletIconUri: "",
  });

  const handleSubmit = async () => {
    const response = isUpdate
      ? await updateWalletAction(Number(oldData.id!), wallet)
      : await createWalletAction(wallet);

    if (!response.success) {
      Alert.alert(
        isUpdate ? "Update Wallet" : "Create Wallet",
        response.message
      );
    } else {
      router.back();
    }
  };

  const handleDelete = async () => {
    if (!oldData.id) return;

    const response = await deleteWalletAction(Number(oldData.id));

    if (!response.success) {
      Alert.alert("Delete Wallet", response.message);
    } else {
      router.back();
    }
  };

  useEffect(() => {
    if (isUpdate) {
      setWallet({ name: oldData.name!, walletIconUri: oldData.image_url! });
    }
  }, [isUpdate, oldData.name, oldData.image_url]);

  return (
    <ModalWrapper>
      <FormContainer
        isUpdate={isUpdate}
        onDelete={handleDelete}
        onSubmit={handleSubmit}
        confirmDeleteMessage={`Are you sure you want to delete this wallet?\nAll transactions related will be deleted as well.`}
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
              image={wallet.walletIconUri || undefined}
              onClear={() => setWallet({ ...wallet, walletIconUri: "" })}
              onImageChange={(image) =>
                setWallet({ ...wallet, walletIconUri: image })
              }
            />
          </ScrollView>
        </View>
      </FormContainer>
    </ModalWrapper>
  );
};

export default WalletsModal;
