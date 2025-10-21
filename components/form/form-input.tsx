import { spacingY } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import { KeyboardTypeOptions, View, ViewStyle } from "react-native";
import { Input } from "../input";
import { FormLabel } from "./form-label";

interface FormInputProps {
  containerStyle?: ViewStyle;
  label: string;
  value: string;
  onChange: (value: string) => void;
  optional?: boolean;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
}
export const FormInput = ({
  containerStyle,
  label,
  keyboardType = "default",
  value,
  onChange,
  optional = false,
  multiline,
}: FormInputProps) => {
  return (
    <View style={[containerStyle, { gap: spacingY._10 }]}>
      <FormLabel optional={optional} label={label} />

      <Input
        keyboardType={keyboardType}
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        containerStyle={
          multiline
            ? {
                flexDirection: "row",
                height: verticalScale(100),
                alignItems: "flex-start",
                paddingVertical: 15,
              }
            : {}
        }
      />
    </View>
  );
};
