import TodoList from "./components/TodoList";
import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Вивчити React" },
    { id: 2, text: "Зробити домашнє завдання" },
    { id: 3, text: "Прогулятись" },
  ]);

  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (newTodo.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: newTodo,
    };

    setTodos([...todos, newTask]);
    setNewTodo("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app">
      <h1>Список задач</h1>
      <div className="input-group">
        <input
          type="text"
          placeholder="Нова задача..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button onClick={addTodo}>Додати</button>
      </div>

      <TodoList todos={todos} onDelete={deleteTodo} />
    </div>
  );
}

export default App;