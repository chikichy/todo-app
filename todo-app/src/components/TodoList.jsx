//reactを使うためのやつ
import React from "react";

//TodoListコンポーネント
export default function TodoList({ todos, toggleTodo, deleteTodo, styles }) {
  return (
    <ul style={styles.list}>
      {todos.length === 0 && (
        <li style={styles.empty}>表示できるタスクがありません</li>
      )}

      {todos.map((t) => (
        <li key={t.id} style={styles.item}>
          <label style={styles.label}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTodo(t.id)}
            />
            <span style={{ ...styles.text, ...(t.done ? styles.done : {}) }}>
              {t.title}
            </span>
          </label>

          <button onClick={() => deleteTodo(t.id)} style={styles.delete}>
            削除
          </button>
        </li>
      ))}
    </ul>
  );
}
