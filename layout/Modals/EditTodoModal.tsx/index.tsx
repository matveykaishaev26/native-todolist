import StyledButton from "@/components/StyledButton";
import StyledModal from "@/components/StyledModal";
import StyledText from "@/components/StyledText";
import StyledTextInput from "@/components/StyledTextInput";
import { Todo } from "@/types/todo";
import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";

type EditTodoModalProps = {
  isOpen: boolean;

  onClose: () => void;
  onUpdate: (title: string) => void;
  title: Todo["title"];
};
const EditTodoModal: React.FC<EditTodoModalProps> = ({ isOpen, onClose, title, onUpdate }) => {
  const [updatedTitle, setUpdatedTitle] = useState(title);
  const [inputError, setInputError] = useState(false);
  const onPressSave = () => {
    if (!updatedTitle) {
      setInputError(true);
      return;
    }

    onUpdate(updatedTitle);
    onClose();
  };
  useEffect(() => {
    if (inputError && updatedTitle) setInputError(false);
  }, [updatedTitle, inputError]);

  useEffect(() => {
    setUpdatedTitle(title);
  }, [isOpen, title]);
  return (
    <StyledModal isOpen={isOpen} onClose={onClose}>
      <View style={styles.modalContentContainer}>
        <StyledText variant="heading">EditTodo</StyledText>
        <View style={styles.inputContainer}>
          <StyledTextInput
            placeholder="Edit..."
            isError={inputError}
            value={updatedTitle}
            onChangeText={setUpdatedTitle}
          />
        </View>

        <View style={styles.buttonsContainer}>
          <StyledButton variant="secondary" label={"Cancel"} onPress={onClose} />
          <StyledButton disabled={inputError} label={"Save"} onPress={onPressSave} />
        </View>
      </View>
    </StyledModal>
  );
};

const styles = StyleSheet.create({
  modalContentContainer: {
    gap: 20,
  },
  inputContainer: {
    minHeight: 60,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 15,
  },
});

export default EditTodoModal;
