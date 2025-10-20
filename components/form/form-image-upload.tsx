import { spacingY } from "@/constants/theme";
import { View, ViewStyle } from "react-native";
import { ImageUpload } from "../image-upload";
import { FormLabel } from "./form-label";

interface FormImageUploadProps {
  containerStyle?: ViewStyle;
  label: string;
  optional?: boolean;
  image?: string;
  onClear: () => void;
  onImageChange: (uri: string) => void;
}
export const FormImageUpload = ({
  containerStyle,
  label,
  optional,
  onClear,
  onImageChange,
  image,
}: FormImageUploadProps) => {
  return (
    <View style={[containerStyle, { gap: spacingY._10 }]}>
      <FormLabel optional={optional} label={label} />

      <ImageUpload
        placeholder="Upload Image"
        file={image}
        onClear={onClear}
        onSelect={(file) => onImageChange(file.uri)}
      />
    </View>
  );
};
