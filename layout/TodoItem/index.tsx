import StyledButton from "@/components/StyledButton";
import StyledCheckbox from "@/components/StyledCheckbox";
import StyledText from "@/components/StyledText";
import { COLORS } from "@/constants/ui";
import { Todo } from "@/types/todo";
import { useState } from "react";
import { StyleSheet, Vibration, View } from "react-native";
import EditTodoModal from "../Modals/EditTodoModal.tsx";
import DeleteTodoModal from "../Modals/DeleteTodoModal/index";

type TodoItemProps = Todo & {
  onCheckTodo: (id: Todo["id"]) => void;
  onDeleteTodo: (id: Todo["id"]) => void;
  onUpdateTodoTitle: (id: Todo["id"], title: Todo["title"]) => void;
};

const TodoItem: React.FC<TodoItemProps> = ({
  id,
  title,
  isCompleted,
  onCheckTodo,
  onDeleteTodo,
  onUpdateTodoTitle,
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const onPressCheck = () => {
    onCheckTodo(id);
  };
  const onPressDelete = () => {
    setIsDeleteModalOpen(true);
    Vibration.vibrate(50);
  };
  const onConfirmDelete = () => {
    onDeleteTodo(id);
  };

  return (
    <View style={styles.container}>
      <View style={styles.checkTitleContainer}>
        <StyledCheckbox checked={isCompleted} onCheck={onPressCheck} />
        <StyledText style={{ textDecorationLine: isCompleted === true ? "line-through" : "none" }}>{title}</StyledText>
      </View>
      <View style={styles.controlsContainer}>
        <StyledButton onPress={() => setIsEditModalOpen(true)} size={"small"} icon={"pencil"} />
        <EditTodoModal
          title={title}
          onUpdate={(title) => onUpdateTodoTitle(id, title)}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
        />
        <StyledButton onPress={onPressDelete} size={"small"} variant="delete" icon={"trash"} />
        <DeleteTodoModal
          onDelete={onConfirmDelete}
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  controlsContainer: {
    flexDirection: "row",
    gap: 5,
  },
  checkTitleContainer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
});

export default TodoItem;
