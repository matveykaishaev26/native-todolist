import { StatusBar, View, StyleSheet } from "react-native";
import Header from "@/layout/Header";
import { COLORS } from "@/constants/ui";
import React from "react";
import TodoList from "@/layout/TodoList";
import TodoCreator from "@/layout/TodoCreator";
import useTodo from "@/hooks/useTodo";

export default function Index() {
  const { onAddTodo, todos, onDeleteTodo, onCheckTodo, completedTodos, onUpdateTodoTitle } = useTodo();
  return (
    <View style={styles.container}>
      <StatusBar barStyle={"light-content"} />
      <Header totalTodos={todos.length} completedTodos={completedTodos.length} />
      <TodoCreator onAddTodo={onAddTodo} />
      <TodoList
        onUpdateTodoTitle={onUpdateTodoTitle}
        onDeleteTodo={onDeleteTodo}
        todos={todos}
        onCheckTodo={onCheckTodo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_BACKGROUND,
  },
});
