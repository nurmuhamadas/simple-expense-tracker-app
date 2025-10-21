import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import { StyleSheet, View, ViewStyle } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { FormLabel } from "./form-label";

interface FormDropdownProps<T> {
  containerStyle?: ViewStyle;
  label: string;
  optional?: boolean;
  options: { label: string; value: T }[];
  selectedOption: T;
  setSelectedOption: (option: T) => void;
}
export const FormDropdown = <T,>({
  containerStyle,
  label,
  optional = false,
  options,
  selectedOption,
  setSelectedOption,
}: FormDropdownProps<T>) => {
  return (
    <View style={[containerStyle, { gap: spacingY._10 }]}>
      <FormLabel optional={optional} label={label} />

      <Dropdown
        activeColor={colors.neutral700}
        style={styles.dropdownContainer}
        placeholderStyle={styles.dropdownPlaceholder}
        selectedTextStyle={styles.dropdownSelectedText}
        iconStyle={styles.dropdownIcon}
        itemTextStyle={styles.dropdownItemText}
        itemContainerStyle={styles.dropdownItemContainer}
        containerStyle={styles.dropdownListContainer}
        data={options}
        maxHeight={300}
        labelField="label"
        valueField="value"
        value={selectedOption}
        onChange={(item) => setSelectedOption(item.value)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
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
