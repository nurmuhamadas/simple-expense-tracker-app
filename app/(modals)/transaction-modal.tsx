import BackButton from "@/components/back-button";
import Button from "@/components/button";
import Header from "@/components/header";
import ModalWrapper from "@/components/modal-wrapper";
import Typo from "@/components/typo";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { CreateTransactionDataType } from "@/types/data";
import { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";

import ImageUpload from "@/components/image-upload";
import Input from "@/components/input";
import { expenseCategories, transactionTypes } from "@/constants/data";
import { STORAGE_FOLDERS } from "@/constants/supabase";
import useFetchData from "@/hooks/use-fetch-data";
import { uploadImage } from "@/services/image-service";
import {
  createTransaction,
  updateTransaction,
} from "@/services/transaction-service";
import { deleteWallet, getAllWalletQuery } from "@/services/wallet-service";
import { formatDate } from "@/utils/date";
import { scale, verticalScale } from "@/utils/styling";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { TrashIcon } from "phosphor-react-native";

const TransactionModal = () => {
  const router = useRouter();
  const oldTransaction = useLocalSearchParams<{
    amount: string;
    category?: string;
    created_at: string;
    date: string;
    description?: string;
    id: string;
    image_url?: string;
    type: string;
    user_id: string;
    wallet_id: string;
  }>();

  const isUpdate = !!oldTransaction.id;

  const [transaction, setTransaction] = useState<CreateTransactionDataType>({
    amount: 0,
    image_url: "",
    category: "",
    date: new Date(),
    description: "",
    type: "expense",
    wallet_id: 0,
  });
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    data: wallets,
    // error: walletError,
    // loading: walletLoading,
  } = useFetchData(getAllWalletQuery);

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    const currentDate = selectedDate || transaction.date;
    setTransaction({ ...transaction, date: currentDate });
    setShowDatePicker(false);
  };

  const validateFields = (data: CreateTransactionDataType) => {
    if (
      !data.amount ||
      !data.date ||
      !data.description ||
      !data.type ||
      (data.type === "expense" && !data.category) ||
      !data.wallet_id
    ) {
      return "Please fill in all the fields";
    }

    if (data.amount < 0) {
      return "Amount cannot be negative";
    }
  };

  const handleSubmit = async () => {
    if (isLoading) return;

    setIsLoading(true);

    let error = validateFields(transaction);

    let imageUrl: string | undefined;

    if (transaction.image_url) {
      const imgRes = await uploadImage(
        transaction.image_url,
        STORAGE_FOLDERS.transactions
      );

      if (!imgRes.success) {
        return imgRes.message;
      }

      imageUrl = imgRes.data;
    }

    if (isUpdate) {
      const res = await updateTransaction({
        ...transaction,
        id: oldTransaction.id!,
        image_url: imageUrl ?? null,
      });

      if (!res.success) {
        error = res.message;
      }
    } else {
      const res = await createTransaction({
        ...transaction,
        image_url: imageUrl ?? null,
      });

      if (!res.success) {
        error = res.message;
      }
    }

    if (error) {
      Alert.alert(
        isUpdate ? "Update Transaction" : "Create Transaction",
        error
      );
    } else {
      router.back();
    }

    setIsLoading(false);
  };

  const handleDelete = async () => {
    if (!oldTransaction.id) return;

    setIsDeleting(true);

    const res = await deleteWallet(Number(oldTransaction.id));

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
      setTransaction({
        ...oldTransaction,
        date: new Date(oldTransaction.date),
        amount: Number(oldTransaction.amount),
        category: oldTransaction.category || null,
        description: oldTransaction.description || null,
        image_url: oldTransaction.image_url || null,
        wallet_id: Number(oldTransaction.wallet_id),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUpdate, JSON.stringify(oldTransaction)]);

  // TODO: Refactor form item to separate component
  // TODO: create validation form service also for wallet
  return (
    <ModalWrapper>
      <View style={styles.container}>
        <Header
          title={isUpdate ? "Update Transaction" : "New Transaction"}
          leftIcon={<BackButton />}
          style={{
            marginBottom: spacingY._10,
          }}
        />

        <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>Type</Typo>
            <Dropdown
              activeColor={colors.neutral700}
              style={styles.dropdownContainer}
              placeholderStyle={styles.dropdownPlaceholder}
              selectedTextStyle={styles.dropdownSelectedText}
              iconStyle={styles.dropdownIcon}
              itemTextStyle={styles.dropdownItemText}
              itemContainerStyle={styles.dropdownItemContainer}
              containerStyle={styles.dropdownListContainer}
              data={transactionTypes}
              maxHeight={300}
              labelField="label"
              valueField="value"
              value={transaction.type}
              onChange={(item) => {
                setTransaction({ ...transaction, type: item.value });
              }}
            />
          </View>
          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>Wallet</Typo>
            <Dropdown
              activeColor={colors.neutral700}
              style={styles.dropdownContainer}
              placeholderStyle={styles.dropdownPlaceholder}
              selectedTextStyle={styles.dropdownSelectedText}
              iconStyle={styles.dropdownIcon}
              itemTextStyle={styles.dropdownItemText}
              itemContainerStyle={styles.dropdownItemContainer}
              containerStyle={styles.dropdownListContainer}
              data={wallets.map((wallet) => ({
                label: `${wallet.name} ($${wallet.amount})`,
                value: wallet.id,
              }))}
              maxHeight={300}
              labelField="label"
              valueField="value"
              value={transaction.wallet_id}
              placeholder="Select wallet"
              onChange={(item) => {
                setTransaction({ ...transaction, wallet_id: item.value });
              }}
            />
          </View>
          {transaction.type === "expense" && (
            <View style={styles.inputContainer}>
              <Typo color={colors.neutral200}>Expense Category</Typo>
              <Dropdown
                activeColor={colors.neutral700}
                style={styles.dropdownContainer}
                placeholderStyle={styles.dropdownPlaceholder}
                selectedTextStyle={styles.dropdownSelectedText}
                iconStyle={styles.dropdownIcon}
                itemTextStyle={styles.dropdownItemText}
                itemContainerStyle={styles.dropdownItemContainer}
                containerStyle={styles.dropdownListContainer}
                data={Object.values(expenseCategories)}
                maxHeight={300}
                labelField="label"
                valueField="value"
                value={transaction.category}
                placeholder="Select category"
                onChange={(item) => {
                  setTransaction({ ...transaction, category: item.value });
                }}
              />
            </View>
          )}

          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>Date</Typo>
            {!showDatePicker && (
              <Pressable
                style={styles.dateInput}
                onPress={() => setShowDatePicker(true)}
              >
                <Typo size={14}>{formatDate(transaction.date)}</Typo>
              </Pressable>
            )}
            {showDatePicker && (
              <View
                style={
                  Platform.OS === "ios"
                    ? styles.iosDatePicker
                    : styles.androidDatePicker
                }
              >
                <DateTimePicker
                  themeVariant="dark"
                  value={transaction.date}
                  textColor={colors.white}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "calendar"}
                  onChange={onDateChange}
                />
              </View>
            )}
          </View>
          <View style={styles.inputContainer}>
            <Typo color={colors.neutral200}>Amount</Typo>
            <Input
              keyboardType="numeric"
              value={transaction.amount.toString()}
              onChangeText={(value) =>
                setTransaction({
                  ...transaction,
                  amount: Number(value.replace(/[^0-9]/g, "")),
                })
              }
            />
          </View>
          <View style={styles.inputContainer}>
            <View style={styles.flexRow}>
              <Typo color={colors.neutral200}>Description</Typo>
              <Typo color={colors.neutral500} size={14}>
                (optional)
              </Typo>
            </View>
            <Input
              value={transaction.description ?? ""}
              multiline
              containerStyle={{
                flexDirection: "row",
                height: verticalScale(100),
                alignItems: "flex-start",
                paddingVertical: 15,
              }}
              onChangeText={(value) =>
                setTransaction({
                  ...transaction,
                  description: value,
                })
              }
            />
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.flexRow}>
              <Typo color={colors.neutral200}>Receipt</Typo>
              <Typo color={colors.neutral500} size={14}>
                (optional)
              </Typo>
            </View>
            <ImageUpload
              placeholder="Upload Image"
              file={transaction.image_url}
              onClear={() => setTransaction({ ...transaction, image_url: "" })}
              onSelect={(file) =>
                setTransaction({ ...transaction, image_url: file.uri })
              }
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
            {isUpdate ? "Update" : "Submit"}
          </Typo>
        </Button>
      </View>
    </ModalWrapper>
  );
};

export default TransactionModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacingX._20,
  },
  form: {
    gap: spacingY._20,
    paddingVertical: spacingY._15,
    paddingBottom: spacingY._40,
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
  inputContainer: {
    gap: spacingY._10,
    marginBottom: spacingY._20,
  },
  iosDatePicker: {
    flexDirection: "row",
    height: verticalScale(54),
    alignItems: "center",
    justifyContent: "center",
    fontSize: verticalScale(14),
    borderWidth: 1,
    color: colors.white,
    borderColor: colors.neutral300,
    borderRadius: radius._17,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._15,
  },
  androidDatePicker: {
    height: verticalScale(54),
    alignItems: "center",
    justifyContent: "center",
    fontSize: verticalScale(14),
    borderWidth: 1,
    color: colors.white,
    borderColor: colors.neutral300,
    borderRadius: radius._17,
    borderCurve: "continuous",
  },
  flexRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacingX._15,
  },
  dateInput: {
    flexDirection: "row",
    height: verticalScale(54),
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.neutral300,
    borderRadius: radius._17,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._15,
  },
  datePickerButton: {
    backgroundColor: colors.neutral700,
    alignSelf: "flex-end",
    padding: spacingY._7,
    marginRight: spacingY._7,
    paddingHorizontal: spacingY._15,
    borderRadius: radius._10,
  },
  dropdownContainer: {
    height: verticalScale(54),
    borderWidth: 1,
    borderColor: colors.neutral300,
    paddingHorizontal: spacingX._15,
    borderRadius: radius._17,
    borderCurve: "continuous",
  },
  dropdownItemText: { color: colors.white },
  dropdownSelectedText: { color: colors.white, fontSize: verticalScale(14) },
  dropdownListContainer: {
    backgroundColor: colors.neutral900,
    borderRadius: radius._15,
    borderCurve: "continuous",
    paddingVertical: spacingY._7,
    top: 5,
    borderColor: colors.neutral500,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 15,
    elevation: 5,
  },
  dropdownPlaceholder: {
    color: colors.white,
  },
  dropdownItemContainer: {
    borderRadius: radius._15,
    marginHorizontal: spacingX._7,
  },
  dropdownIcon: {
    height: verticalScale(30),
    tintColor: colors.neutral300,
  },
});
