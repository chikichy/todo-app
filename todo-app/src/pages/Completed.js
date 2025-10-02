export default function Completed({ todos, toggleTodo, deleteTodo, styles }) {
  const list = todos.filter((t) => t.done);
  if (!list.length) return <div style={styles.empty}>完了タスクはありません</div>;

  return (
    <>
      <button
        onClick={() => {
          // 親の setTodos がないので、Completedページでは一括削除は個別削除で代替
          // 一括削除を入れたい場合は App.js にハンドラを追加してここへ渡してください
          for (const t of list) deleteTodo(t.id);
        }}
        style={{ ...styles.delete, borderColor: "#555", color: "#555" }}
      >
        完了済みを一括削除
      </button>

      <ul style={{ ...styles.list, marginTop: 8 }}>
        {list.map((t) => (
          <li key={t.id} style={styles.item}>
            <label style={styles.label}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTodo(t.id)}
              />
              <span style={{ ...styles.text, ...styles.done }}>{t.title}</span>
            </label>
            <button style={styles.delete} onClick={() => deleteTodo(t.id)}>
              削除
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
