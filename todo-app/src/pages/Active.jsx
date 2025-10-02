//reactを使うためのやつ
import React from "react";
//TodoListコンポーネントを使うためのやつ
import TodoList from "../components/TodoList";

export default function Active({ todos, toggleTodo, deleteTodo, styles }) {
  const filtered = todos.filter((t) => !t.done);
  return <TodoList todos={filtered} toggleTodo={toggleTodo} deleteTodo={deleteTodo} styles={styles} />;
}
