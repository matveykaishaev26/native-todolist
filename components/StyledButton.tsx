import { TouchableOpacity, TouchableOpacityProps, StyleSheet } from "react-native";
import StyledText from "./StyledText";
import { COLORS } from "@/constants/ui";
import { Ionicons } from "@expo/vector-icons";
type StyledButtonProps = TouchableOpacityProps & {
  label?: string;
  icon?: React.ComponentProps<typeof Ionicons>["name"];
  size?: "default" | "small" | "large";
  variant?: "primary" | "delete" | "secondary";
};
const StyledButton: React.FC<StyledButtonProps> = ({ label, disabled, variant = "primary", size, icon, ...props }) => {
  const textVariant = (() => {
    if (size === "large") return "heading";
    return "small";
  })();
  return (
    <TouchableOpacity
      style={[
        styles.base,
        size === "small" ? styles.small : null,
        size === "large" ? styles.large : null,

        variant === "delete" ? styles.delete : null,
        variant === "secondary" ? styles.secondary : null,

        disabled ? styles.disabled : null,
      ]}
      {...props}
      disabled={disabled}
    >
      {label && <StyledText variant={textVariant}>{label}</StyledText>}
      {icon && <Ionicons name={icon} size={14} color={COLORS.PRIMARY_TEXT} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: COLORS.PRIMARY_ACTIVE_BUTTON,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
  },
  //Sizes
  small: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  large: {
    paddingHorizontal: 30,
  },
  //Variants
  delete: {
    backgroundColor: COLORS.PRIMARY_RED,
  },
  secondary: {
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
    borderColor: COLORS.PRIMARY_ACTIVE_BUTTON,
  },

  disabled: {
    opacity: 0.7,
  },
});
export default StyledButton;
