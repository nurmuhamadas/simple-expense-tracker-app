import { darkColors, spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { scale, verticalScale } from "@/utils/styling";
import { TrashIcon } from "phosphor-react-native";
import { ReactNode, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { Button } from "../button";
import { Typo } from "../typo";

interface FormContainerProps {
  children?: ReactNode;
  isUpdate: boolean;
  createButtonLabel?: string;
  updateButtonLabel?: string;
  confirmDeleteMessage?: string;
  onDelete?: () => Promise<any>;
  onSubmit: () => Promise<any>;
}
export const FormContainer = ({
  children,
  isUpdate,
  updateButtonLabel = "Update",
  createButtonLabel = "Create",
  confirmDeleteMessage = "Are you sure you want to delete this data?",
  onDelete,
  onSubmit,
}: FormContainerProps) => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (isDeleting || isLoading) return;

    setIsDeleting(true);

    await onDelete?.();

    setIsDeleting(false);
  };

  const handleSubmit = async () => {
    if (isDeleting || isLoading) return;

    setIsLoading(true);

    await onSubmit();

    setIsLoading(false);
  };

  const showDeleteAlert = () => {
    Alert.alert("Confirm Delete", confirmDeleteMessage, [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        onPress: handleDelete,
        style: "destructive",
      },
    ]);
  };

  return (
    <>
      {children}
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
              color={darkColors.neutral}
            />
          </Button>
        )}
        <Button
          loading={isLoading}
          disabled={isDeleting}
          onPress={handleSubmit}
          style={{ flex: 1 }}
        >
          <Typo color={colors.neutral1000} fontWeight={"700"}>
            {isUpdate ? updateButtonLabel : createButtonLabel}
          </Typo>
        </Button>
      </View>
    </>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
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
  });
