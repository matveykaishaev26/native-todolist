import { COLORS } from "@/constants/ui";
import { TextInput, TextInputProps, StyleSheet } from "react-native";

type StyledTextInputProps = TextInputProps & {
  isError?: boolean;
};
const StyledTextInput: React.FC<StyledTextInputProps> = ({ ...props }) => {
  return (
    <TextInput
      isError={props.isError}
      placeholderTextColor={COLORS.PLACEHOLDER}
      style={[style.input, props.style, props.isError ? style.error : null]}
      {...props}
    />
  );
};

const style = StyleSheet.create({
  input: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    color: COLORS.PRIMARY_TEXT,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY_BORDER,
    flex: 1,
  },
  error: {
    borderColor: COLORS.PRIMARY_RED,
  },
});
export default StyledTextInput;
