import StyledButton from "@/components/StyledButton";
import StyledModal from "@/components/StyledModal";
import StyledText from "@/components/StyledText";
import { View, StyleSheet } from "react-native";
type DeleteTodoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
};
const DeleteTodoModal: React.FC<DeleteTodoModalProps> = ({ isOpen, onClose, onDelete }) => {
  return (
    <StyledModal isOpen={isOpen} onClose={onClose}>
      <View style={styles.modalContentContainer}>
        <StyledText variant="heading">Delete Todo</StyledText>
      <StyledText variant="subtitle">Are you sure?</StyledText>
      </View>

      <View style={styles.buttonsContainer}>
        <StyledButton variant="secondary" label={"Cancel"} onPress={onClose} />
        <StyledButton label={"Delete"} onPress={onDelete} />
      </View>
    </StyledModal>
  );
};
const styles = StyleSheet.create({
  modalContentContainer: {
    gap: 20,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 15,
    marginTop: 20,
  },
});
export default DeleteTodoModal;
