// index.js
// Node.js + Express
// テーマ: シンプルな「TODOリスト」アプリ
// 重点ポイント:
// ・コンポーネント作成（関数でUI部品を分離）
// ・状態とイベントハンドリング
// ・データのマッピング
// ・非同期処理とデータフェッチ

const express = require("express");
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>シンプルTODOアプリ</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f2f2f2;
      margin: 0;
      padding: 0;
    }
    header {
      background: #333;
      color: white;
      padding: 1rem;
      text-align: center;
    }
    main {
      max-width: 600px;
      margin: 2rem auto;
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
    }
    input {
      padding: 0.5rem;
      width: 70%;
    }
    button {
      padding: 0.5rem 1rem;
      margin-left: 0.5rem;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      padding: 0.5rem;
      border-bottom: 1px solid #ddd;
      cursor: pointer;
    }
    li.done {
      text-decoration: line-through;
      color: #888;
    }
  </style>
</head>
<body>
  <header>
    <h1>TODOリスト</h1>
  </header>

  <main>
    <input id="todoInput" type="text" placeholder="やることを入力">
    <button id="addBtn">追加</button>
    <ul id="todoList"></ul>
  </main>

  <script>
  const input = document.getElementById("todoInput");
  const addBtn = document.getElementById("addBtn");
  const list = document.getElementById("todoList");
    // ===== 状態（state） =====
    let todos = [];

    // ===== コンポーネント =====
    function TodoItem(todo, index) {
      const li = document.createElement("li");
      li.textContent = todo.text;
      if (todo.done) {
        li.classList.add("done");
      }

      // イベントハンドリング
      li.addEventListener("click", () => {
        todos[index].done = !todos[index].done;
        render();
      });

      return li;
    }

    // ===== データのマッピング =====
    function render() {
      list.innerHTML = "";
      todos.map((todo, index) => {
        list.appendChild(TodoItem(todo, index));
      });
    }

    // ===== イベント =====
    addBtn.addEventListener("click", () => {
      if (input.value === "") return;

      todos.push({ text: input.value, done: false });
      input.value = "";
      render();
    });

    // ===== 非同期処理（初期データ取得） =====
    fetch("/initial-data")
      .then(res => res.json())
      .then(data => {
        todos = data;
        render();
      });
  </script>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`サーバー起動: http://localhost:${PORT}`);
});
