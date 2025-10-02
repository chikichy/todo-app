//useState 値を変えるために必要な操作
import React, { useState } from "react";

//react-router-dom　ページが変わったように見せる
//BrowserRouter ブラウザのURLとReactの画面をつなぐ
//Routes URLに表示するページを選ぶやつ した見たらRouteって書いてある！
//Route パスで表示するコンポーネントを設定
//NavLink リンクを作るためのやつ
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import All from "./pages/All";
import Active from "./pages/Active";
import Completed from "./pages/Completed";

export default function App() {
  // 状態
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // 追加
  const addTodo = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    const id = (crypto?.randomUUID?.() || String(Date.now()));
    setTodos((prev) => [...prev, { id, title, done: false }]);
    setText("");
  };

  // 完了トグル
  const toggleTodo = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  // 削除
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <BrowserRouter>
      <main style={styles.container}>
        <h1 style={styles.title}>ToDo一覧（ホーム）</h1>

        {/* 入力フォーム（どのページでも上に表示） */}
        <form onSubmit={addTodo} style={styles.form}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="やることを入力（例：英単語を20語覚える）"
            style={styles.input}
          />
          <button type="submit" style={styles.button}>追加</button>
        </form>

        {/* ナビゲーション */}
        <nav style={styles.nav}>
          <NavLink to="/" end style={linkStyle} className={({isActive}) => isActive ? "active" : ""}>すべて</NavLink>
          <NavLink to="/active" style={linkStyle} className={({isActive}) => isActive ? "active" : ""}>未完了</NavLink>
          <NavLink to="/completed" style={linkStyle} className={({isActive}) => isActive ? "active" : ""}>完了</NavLink>
        </nav>

        {/* ページ切替 */}
        <Routes>
          {/*上からAll.js　Active.js　Completed.jsに遷移！！ */}
          <Route path="/" element={<All todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} styles={styles} />} />
          <Route path="/active" element={<Active todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} styles={styles} />} />
          <Route path="/completed" element={<Completed todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} styles={styles} />} />
        </Routes>

        <p style={styles.footer}>未完了: {remaining} / 合計: {todos.length}</p>
      </main>
    </BrowserRouter>
  );
}

// リンクのざっくりスタイル
// ✅ 修正後: isActive を使う
const linkStyle = ({ isActive }) => ({
  padding: "6px 10px",
  borderRadius: 8,
  border: "1px solid #ddd",
  textDecoration: "none",
  color: isActive ? "#fff" : "#333",
  background: isActive ? "#333" : "#fff",
});


// 見た目（CSS相当）
const styles = {
  container: { maxWidth: 640, margin: "40px auto", padding: 16, fontFamily: "system-ui, sans-serif" },
  title: { fontSize: 24, fontWeight: 700, marginBottom: 16 },
  form: { display: "flex", gap: 8, marginBottom: 12 },
  input: { flex: 1, padding: "10px 12px", border: "1px solid #ddd", borderRadius: 8 },
  button: { padding: "10px 16px", borderRadius: 8, border: "1px solid #333", background: "#333", color: "#fff", cursor: "pointer" },
  nav: { display: "flex", gap: 8, marginBottom: 16 },
  list: { listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 },
  empty: { padding: 16, color: "#666", background: "#fafafa", border: "1px dashed #ddd", borderRadius: 8, textAlign: "center" },
  item: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, border: "1px solid #eee", borderRadius: 10 },
  label: { display: "flex", alignItems: "center", gap: 8 },
  text: { fontSize: 16 },
  done: { textDecoration: "line-through", color: "#999" },
  delete: { border: "1px solid #e11", color: "#e11", background: "#fff", borderRadius: 8, padding: "6px 10px", cursor: "pointer" },
  footer: { marginTop: 12, color: "#666", fontSize: 14 }
};
