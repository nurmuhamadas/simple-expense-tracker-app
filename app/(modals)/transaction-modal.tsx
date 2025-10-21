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
import { spacingY } from "@/constants/theme";
import {
  createTransactionAction,
  CreateTransactionEntityType,
  deleteTransactionAction,
  mapTransactionParamsToTransactionEntity,
  TransactionModalParams,
  updateTransactionAction,
} from "@/features/transactions";
import {
  expenseCategories,
  transactionTypes,
} from "@/features/transactions/utils/data";
import { useGetWalletOptions } from "@/features/wallets";
import { commonStyles } from "@/styles/common.styles";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, View } from "react-native";

const TransactionModal = () => {
  const router = useRouter();
  const oldTransaction = useLocalSearchParams<TransactionModalParams>();

  const isUpdate = !!oldTransaction.id;

  const [transaction, setTransaction] = useState<CreateTransactionEntityType>({
    type: "expense",
    amount: 0,
    date: new Date(),
    walletId: 0,
  });

  const { data: walletOptions } = useGetWalletOptions();

  const handleSubmit = async () => {
    const response = isUpdate
      ? await updateTransactionAction(oldTransaction.id, transaction)
      : await createTransactionAction(transaction);

    if (!response.success) {
      Alert.alert(
        isUpdate ? "Update Transaction" : "Create Transaction",
        response.message
      );
    } else {
      router.back();
    }
  };

  const handleDelete = async () => {
    if (!oldTransaction.id) return;

    const res = await deleteTransactionAction(oldTransaction.id);

    if (!res.success) {
      Alert.alert("Delete Transaction", res.message);
    }

    router.back();
  };

  useEffect(() => {
    if (isUpdate) {
      setTransaction(mapTransactionParamsToTransactionEntity(oldTransaction));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUpdate, JSON.stringify(oldTransaction)]);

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
              selectedOption={transaction.walletId}
              setSelectedOption={(option) => {
                setTransaction({ ...transaction, walletId: option });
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
              image={transaction.receiptUri || undefined}
              onClear={() => setTransaction({ ...transaction, receiptUri: "" })}
              onImageChange={(uri) =>
                setTransaction({ ...transaction, receiptUri: uri })
              }
            />
          </ScrollView>
        </View>
      </FormContainer>
    </ModalWrapper>
  );
};

export default TransactionModal;
