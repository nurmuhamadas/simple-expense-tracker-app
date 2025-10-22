import { radius, spacingX, spacingY } from "@/constants/theme";
import { ColorType, useTheme } from "@/context/theme-context";
import { formatDate } from "@/utils/formatter";
import { verticalScale } from "@/utils/styling";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { Platform, Pressable, StyleSheet, View, ViewStyle } from "react-native";
import { Typo } from "../typo";
import { FormLabel } from "./form-label";

interface FormDatePickerProps {
  containerStyle?: ViewStyle;
  label: string;
  optional?: boolean;
  value: Date;
  onChange: (value: Date) => void;
}
export const FormDatePicker = ({
  containerStyle,
  label,
  optional = false,
  value = new Date(),
  onChange,
}: FormDatePickerProps) => {
  const { colors } = useTheme();

  const styles = getStyles(colors);

  const [showDatePicker, setShowDatePicker] = useState(false);

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    const currentDate = selectedDate || value;
    onChange(currentDate);
    setShowDatePicker(false);
  };

  return (
    <View style={[containerStyle, { gap: spacingY._10 }]}>
      <FormLabel optional={optional} label={label} />

      {!showDatePicker && (
        <Pressable
          style={styles.dateInput}
          onPress={() => setShowDatePicker(true)}
        >
          <Typo size={14}>{formatDate(value)}</Typo>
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
            value={value}
            textColor={colors.neutral}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "calendar"}
            onChange={onDateChange}
          />
        </View>
      )}
    </View>
  );
};

const getStyles = (colors: ColorType) =>
  StyleSheet.create({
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
    iosDatePicker: {
      flexDirection: "row",
      height: verticalScale(54),
      alignItems: "center",
      justifyContent: "center",
      fontSize: verticalScale(14),
      borderWidth: 1,
      color: colors.neutral,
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
      color: colors.neutral,
      borderColor: colors.neutral300,
      borderRadius: radius._17,
      borderCurve: "continuous",
    },
  });
