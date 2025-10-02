import React from "react";
import TodoList from "../components/TodoList";

export default function Completed({ todos, toggleTodo, deleteTodo, styles }) {
  const filtered = todos.filter((t) => t.done);
  return <TodoList todos={filtered} toggleTodo={toggleTodo} deleteTodo={deleteTodo} styles={styles} />;
}
