export default function All({ todos, toggleTodo, deleteTodo, styles }) {
  if (!todos.length) return <div style={styles.empty}>タスクはありません</div>;

  return (
    <ul style={styles.list}>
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
          <button style={styles.delete} onClick={() => deleteTodo(t.id)}>
            削除
          </button>
        </li>
      ))}
    </ul>
  );
}
