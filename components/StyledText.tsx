import { COLORS } from "@/constants/ui";
import { Text, TextProps, StyleSheet } from "react-native";

type StyledTextProps = TextProps & {
  variant?: "primary" | "title" | "subtitle" | "heading" | "small";
};

const StyledText: React.FC<StyledTextProps> = ({ children, variant = "primary", style, ...props }) => {
  return (
    <Text
      style={[
        styles.base,
        style,
        variant === "title" ? styles.title : null,
        variant === "heading" ? styles.heading : null,
        variant === "subtitle" ? styles.subtitle : null,
        variant === "small" ? styles.small : null,

      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    color: COLORS.PRIMARY_TEXT,
  },
  title: {
    fontSize: 32,
    lineHeight: 36,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "300",
  },
  heading: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "600",
  },
  small: {
    fontSize: 14,
    lineHeight: 18,
  },
});

export default StyledText;
