// index.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// 初期データを空に設定
app.get("/initial-data", (req, res) => {
  res.json([]); 
});

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>TODOリスト - 期限と優先度管理</title>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #f0f2f5; margin: 0; padding: 0; color: #1c1e21; }
    header { background: #003566; color: white; padding: 1.2rem; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
    main { max-width: 600px; margin: 2rem auto; background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }

    /* 入力フォーム設定 */
    .form-container { display: flex; flex-direction: column; gap: 15px; margin-bottom: 2rem; padding: 1.5rem; background: #f8f9fa; border-radius: 10px; border: 1px solid #e9ecef; }
    .input-row { display: flex; flex-direction: column; gap: 5px; }
    .input-flex { display: flex; gap: 10px; }
    .input-flex > div { flex: 1; display: flex; flex-direction: column; gap: 5px; }
    
    label { font-size: 0.85rem; font-weight: bold; color: #495057; }
    input, select { padding: 10px; border: 1px solid #ced4da; border-radius: 6px; font-size: 1rem; }
    
    button#addBtn { background: #ffc300; color: #000814; border: none; padding: 12px; border-radius: 6px; cursor: pointer; font-size: 1rem; font-weight: bold; transition: 0.2s; margin-top: 10px; }
    button#addBtn:hover { background: #ffd60a; transform: translateY(-1px); }

    /* リスト表示設定 */
    ul { list-style: none; padding: 0; }
    li { display: flex; align-items: flex-start; padding: 1rem; border-bottom: 1px solid #f1f3f5; transition: 0.2s; gap: 12px; }
    li:hover { background: #f8f9fa; }
    li.done { opacity: 0.6; }
    li.done .todo-text { text-decoration: line-through; color: #adb5bd; }

    .checkbox { width: 18px; height: 18px; margin-top: 5px; cursor: pointer; }
    .todo-info { flex: 1; }
    .todo-text { display: block; font-size: 1.05rem; font-weight: bold; margin-bottom: 6px; }
    
    /* ラベルのデザイン */
    .meta-labels { display: flex; gap: 15px; font-size: 0.8rem; color: #6c757d; }
    .label-group { display: flex; align-items: center; gap: 4px; }
    .priority-tag { padding: 2px 8px; border-radius: 4px; color: white; font-weight: bold; }
    .prio-高 { background: #ef233c; }
    .prio-中 { background: #f3722c; }
    .prio-低 { background: #8d99ae; }

    .empty-msg { text-align: center; color: #adb5bd; padding: 2rem; }
  </style>
</head>
<body>
  <header><h1>マイ TODO リスト</h1></header>
  <div id="root"></div>

  <script type="text/babel">
    const { useState, useEffect } = React;

    function App() {
      const [todos, setTodos] = useState([]);
      const [task, setTask] = useState("");
      const [date, setDate] = useState("");
      const [priority, setPriority] = useState("中");

      // 起動時にデータを取得（現在は空配列が返ってくる）
      useEffect(() => {
        fetch("/initial-data").then(res => res.json()).then(data => setTodos(data));
      }, []);

      const handleAdd = () => {
        if (!task.trim()) return;
        const newTodo = { text: task, date: date || "未設定", priority, done: false };
        setTodos([newTodo, ...todos]);
        // 入力欄をクリア
        setTask(""); setDate(""); setPriority("中");
      };

      const toggleTodo = (index) => {
        const newTodos = [...todos];
        newTodos[index].done = !newTodos[index].done;
        setTodos(newTodos);
      };

      return (
        <main>
          <div className="form-container">
            <div className="input-row">
              <label>やるべきタスク</label>
              <input type="text" value={task} onChange={e => setTask(e.target.value)} placeholder="例: 書類を郵送する" />
            </div>
            
            <div className="input-flex">
              <div>
                <label>いつまで（期限）</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} />
              </div>
              <div>
                <label>優先度</label>
                <select value={priority} onChange={e => setPriority(e.target.value)}>
                  <option value="高">高（優先）</option>
                  <option value="中">中（ふつう）</option>
                  <option value="低">低（あとで）</option>
                </select>
              </div>
            </div>
            
            <button id="addBtn" onClick={handleAdd}>リストに追加</button>
          </div>

          {todos.length === 0 ? (
            <div className="empty-msg">タスクはありません。上のフォームから追加してください。</div>
          ) : (
            <ul>
              {todos.map((todo, i) => (
                <li key={i} className={todo.done ? "done" : ""}>
                  <input type="checkbox" className="checkbox" checked={todo.done} onChange={() => toggleTodo(i)} />
                  <div className="todo-info">
                    <span className="todo-text">{todo.text}</span>
                    <div className="meta-labels">
                      <span className="label-group">📅 期限: {todo.date}</span>
                      <span className="label-group">
                        🚩 優先度: <span className={"priority-tag prio-" + todo.priority}>{todo.priority}</span>
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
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
  console.log("Server running: http://localhost:3000");
});