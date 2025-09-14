import { Todo } from "@/types/todo";
import { FlatList, View } from "react-native";
import TodoItem from "../TodoItem";
type TodoListProps = {
  todos: Todo[];
  onCheckTodo: (id: Todo["id"]) => void;
  onDeleteTodo: (id: Todo["id"]) => void;
  onUpdateTodoTitle: (id: Todo["id"], title: Todo["title"]) => void;
};
const TodoList: React.FC<TodoListProps> = ({ todos, onUpdateTodoTitle, onCheckTodo, onDeleteTodo }: TodoListProps) => {
  return (
    <View>
      <FlatList
        data={todos}
        keyExtractor={(todo) => todo.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            id={item.id}
            onCheckTodo={onCheckTodo}
            onDeleteTodo={onDeleteTodo}
            onUpdateTodoTitle={onUpdateTodoTitle}
            isCompleted={item.isCompleted}
            title={item.title}
          />
        )}
      />
    </View>
  );
};

export default TodoList;
