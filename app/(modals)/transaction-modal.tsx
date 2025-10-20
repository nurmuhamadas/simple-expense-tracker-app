import {
  BackButton,
  FormContainer,
  FormDatePicker,
  FormDropdown,
  FormImageUpload,
  FormInput,
  Header,
  ModalWrapper,
} from "@/components";
import { expenseCategories, transactionTypes } from "@/constants/data";
import { STORAGE_FOLDERS } from "@/constants/supabase";
import { spacingY } from "@/constants/theme";
import { useGetWalletOptions } from "@/features/wallets";
import { uploadImage } from "@/services/image-service";
import {
  createTransaction,
  updateTransaction,
} from "@/services/transaction-service";
import { deleteWallet } from "@/services/wallet-service";
import { commonStyles } from "@/styles/common.styles";
import { CreateTransactionDataType } from "@/types/data";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, View } from "react-native";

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

  const { data: walletOptions } = useGetWalletOptions();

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
  };

  const handleDelete = async () => {
    if (!oldTransaction.id) return;

    const res = await deleteWallet(Number(oldTransaction.id));

    if (!res.success) {
      Alert.alert("Delete Wallet", res.message);
    }

    router.back();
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

  // TODO: create validation form service also for wallet
  return (
    <ModalWrapper>
      <FormContainer
        isUpdate={isUpdate}
        onDelete={handleDelete}
        onSubmit={handleSubmit}
        confirmDeleteMessage="Are you sure you want to delete this transaction?"
      >
        <View style={commonStyles.container}>
          <Header
            title={isUpdate ? "Update Transaction" : "New Transaction"}
            leftIcon={<BackButton />}
            style={{
              marginBottom: spacingY._10,
            }}
          />

          <ScrollView
            contentContainerStyle={commonStyles.form}
            showsVerticalScrollIndicator={false}
          >
            <FormDropdown
              label="Type"
              options={transactionTypes}
              selectedOption={transaction.type}
              setSelectedOption={(option) => {
                setTransaction({ ...transaction, type: option });
              }}
            />
            <FormDropdown
              label="Wallet"
              options={walletOptions}
              selectedOption={transaction.wallet_id}
              setSelectedOption={(option) => {
                setTransaction({ ...transaction, wallet_id: option });
              }}
            />
            {transaction.type === "expense" && (
              <FormDropdown
                label="Expense Category"
                options={Object.values(expenseCategories)}
                selectedOption={transaction.category}
                setSelectedOption={(option) => {
                  setTransaction({ ...transaction, category: option });
                }}
              />
            )}
            <FormDatePicker
              label="Date"
              value={transaction.date}
              onChange={(value) =>
                setTransaction({ ...transaction, date: value })
              }
            />
            <FormInput
              label="Amount"
              keyboardType="numeric"
              value={transaction.amount.toString()}
              onChange={(value) =>
                setTransaction({
                  ...transaction,
                  amount: Number(value.replace(/[^0-9]/g, "")),
                })
              }
            />
            <FormInput
              label="Description"
              optional
              value={transaction.description ?? ""}
              multiline
              onChange={(value) =>
                setTransaction({
                  ...transaction,
                  description: value,
                })
              }
            />

            <FormImageUpload
              label="Receipt"
              optional
              image={transaction.image_url || undefined}
              onClear={() => setTransaction({ ...transaction, image_url: "" })}
              onImageChange={(uri) =>
                setTransaction({ ...transaction, image_url: uri })
              }
            />
          </ScrollView>
        </View>
      </FormContainer>
    </ModalWrapper>
  );
};

export default TransactionModal;
