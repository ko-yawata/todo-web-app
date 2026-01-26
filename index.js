// index.js
// Node.js + Express + React (CDN)
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// ダミーデータ用のエンドポイント（初期データ取得用）
app.get("/initial-data", (req, res) => {
  res.json([
    { text: "Reactの勉強", date: "2026-01-27", priority: "高", done: false },
    { text: "買い物に行く", date: "2026-01-28", priority: "中", done: true }
  ]);
});

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>React TODOアプリ (日付・優先度付き)</title>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f4f7f6; margin: 0; padding: 0; }
    header { background: #2c3e50; color: white; padding: 1rem; text-align: center; }
    main { max-width: 700px; margin: 2rem auto; background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    
    .input-group { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 2rem; padding: 1rem; background: #f9f9f9; border-radius: 8px; }
    input[type="text"] { flex: 2; padding: 0.6rem; border: 1px solid #ddd; border-radius: 4px; min-width: 200px; }
    input[type="date"], select { padding: 0.6rem; border: 1px solid #ddd; border-radius: 4px; }
    
    button#addBtn { background: #27ae60; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 4px; cursor: pointer; font-weight: bold; }
    button#addBtn:hover { background: #219150; }

    ul { list-style: none; padding: 0; }
    li { 
      display: flex; align-items: center; justify-content: space-between;
      padding: 1rem; border-bottom: 1px solid #eee; transition: 0.2s;
    }
    li:hover { background: #fcfcfc; }
    li.done .todo-text { text-decoration: line-through; color: #aaa; }
    
    .todo-info { display: flex; align-items: center; gap: 15px; flex: 1; cursor: pointer; }
    .meta-data { font-size: 0.85rem; color: #666; display: flex; gap: 10px; }
    .priority-tag { padding: 2px 8px; border-radius: 10px; font-size: 0.75rem; color: white; }
    .prio-高 { background: #e74c3c; }
    .prio-中 { background: #f39c12; }
    .prio-低 { background: #95a5a6; }
  </style>
</head>
<body>
  <header>
    <h1>React TODOリスト</h1>
  </header>
  <div id="root"></div>

  <script type="text/babel">
    const { useState, useEffect } = React;

    // --- コンポーネント: 個別のTODO項目 ---
    function TodoItem({ todo, index, onToggle }) {
      return (
        <li className={todo.done ? "done" : ""}>
          <div className="todo-info" onClick={() => onToggle(index)}>
            <input type="checkbox" checked={todo.done} readOnly />
            <span className="todo-text"><strong>{todo.text}</strong></span>
            <div className="meta-data">
              <span>📅 {todo.date || "期限なし"}</span>
              <span className={"priority-tag prio-" + todo.priority}>
                {todo.priority}
              </span>
            </div>
          </div>
        </li>
      );
    }

    // --- メインアプリ ---
    function App() {
      const [todos, setTodos] = useState([]);
      const [inputText, setInputText] = useState("");
      const [inputDate, setInputDate] = useState("");
      const [inputPriority, setInputPriority] = useState("中");

      // データのフェッチ
      useEffect(() => {
        fetch("/initial-data")
          .then(res => res.json())
          .then(data => setTodos(data));
      }, []);

      const addTodo = () => {
        if (!inputText.trim()) return;
        const newTodo = {
          text: inputText,
          date: inputDate,
          priority: inputPriority,
          done: false
        };
        setTodos([...todos, newTodo]);
        // フォームのリセット
        setInputText("");
        setInputDate("");
      };

      const toggleTodo = (index) => {
        const newTodos = [...todos];
        newTodos[index].done = !newTodos[index].done;
        setTodos(newTodos);
      };

      return (
        <main>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="何をする？" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <input 
              type="date" 
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
            />
            <select value={inputPriority} onChange={(e) => setInputPriority(e.target.value)}>
              <option value="高">高</option>
              <option value="中">中</option>
              <option value="低">低</option>
            </select>
            <button id="addBtn" onClick={addTodo}>追加</button>
          </div>

          <ul>
            {todos.map((todo, index) => (
              <TodoItem 
                key={index} 
                todo={todo} 
                index={index} 
                onToggle={toggleTodo} 
              />
            ))}
          </ul>
        </main>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(<App />);
  </script>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`サーバー起動: http://localhost:${PORT}`);
});