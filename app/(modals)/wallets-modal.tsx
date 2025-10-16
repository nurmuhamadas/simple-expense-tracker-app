import BackButton from "@/components/back-button";
import Button from "@/components/button";
import Header from "@/components/header";
import Input from "@/components/input";
import ModalWrapper from "@/components/modal-wrapper";
import Typo from "@/components/typo";
import { colors, spacingX, spacingY } from "@/constants/theme";
import { uploadImage } from "@/services/image-service";
import { CreateWalletDataType } from "@/types/data";
import { scale, verticalScale } from "@/utils/styling";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";

import ImageUpload from "@/components/image-upload";
import { STORAGE_FOLDERS } from "@/constants/supabase";
import { createWallet } from "@/services/wallet-service";
import { useRouter } from "expo-router";

const WalletsModal = () => {
  const router = useRouter();

  const [wallet, setWallet] = useState<CreateWalletDataType>({
    name: "",
    image_url: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    const { name, image_url } = wallet;

    if (!name.trim() || !image_url) {
      Alert.alert("Create Wallet", "Please fill in all the fields");
      return;
    }

    setIsLoading(true);

    let newImageUrl: string;
    const imageRes = await uploadImage(image_url, STORAGE_FOLDERS.wallets);

    if (!imageRes.success) {
      Alert.alert("Create Wallet", imageRes.message);
      return;
    }

    newImageUrl = imageRes.data;

    const res = await createWallet({ name, image_url: newImageUrl });

    if (!res.success) {
      Alert.alert("Create Wallet", res.message);
    }

    router.back();
    setIsLoading(false);
  };

  return (
    <ModalWrapper>
      <View style={styles.container}>
        <Header
          title="New Wallet"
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
        <Button loading={isLoading} onPress={handleSubmit} style={{ flex: 1 }}>
          <Typo color={colors.black} fontWeight={"700"}>
            Add Wallet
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
