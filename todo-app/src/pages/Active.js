//Active画面を作るためのもの
export default function Active({ todos, toggleTodo, deleteTodo, styles }) {
  const list = todos.filter((t) => !t.done);
  if (!list.length) return <div style={styles.empty}>未完了タスクはありません</div>;

  return (
    <ul style={styles.list}>
      {list.map((t) => (
        <li key={t.id} style={styles.item}>
          <label style={styles.label}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTodo(t.id)}
            />
            <span style={styles.text}>{t.title}</span>
          </label>
          <button style={styles.delete} onClick={() => deleteTodo(t.id)}>
            削除
          </button>
        </li>
      ))}
    </ul>
  );
}
