import StyledButton from "@/components/StyledButton";
import StyledTextInput from "@/components/StyledTextInput";
import { Todo } from "@/types/todo";
import React, { useEffect } from "react";
import { View, StyleSheet, Keyboard } from "react-native";
type TodoCreatorProps = {
  onAddTodo: (title: Todo["title"]) => void;
};
const TodoCreator: React.FC<TodoCreatorProps> = ({ onAddTodo }) => {
  const [text, setText] = React.useState("");

  const [inputError, setInputError] = React.useState(false);

  useEffect(() => {
    if (inputError && text) setInputError(false);
  }, [text, inputError]);
  const onPressAdd = () => {
    if (!text) {
      setInputError(true);
      return;
    }
    Keyboard.dismiss();
    onAddTodo(text);
    setText("");
    setInputError(false);
  };
  return (
    <View style={styles.container}>
      <StyledTextInput isError={inputError} placeholder="Add a task..." value={text} onChangeText={setText} />
      <StyledButton size="large" label="+" onPress={onPressAdd} disabled={!text} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    gap: 10,
  },
});

export default TodoCreator;
