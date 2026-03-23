import { useState, useEffect } from "react";
import TodoList from "./components/TodoList";

const API_URL = "http://localhost:3000/tasks";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  const addTodo = async () => {
    if (!newTodo.trim()) return;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: newTodo }),
    });

    const data = await res.json();
    setTodos([...todos, data]);
    setNewTodo("");
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setTodos(todos.filter((t) => t.id !== id));
  };

  const editTodo = async (id, newTitle) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: newTitle }),
    });

    const updated = await res.json();

    setTodos(todos.map((t) => (t.id === id ? updated : t)));
  };

  return (
    <div className="app">
      <h1>Список задач</h1>

      <div className="input-group">
        <input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Нова задача..."
        />
        <button onClick={addTodo}>Додати</button>
      </div>

      <TodoList
        todos={todos}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
}

export default App;