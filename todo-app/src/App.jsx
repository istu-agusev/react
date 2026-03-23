import TodoList from "./components/TodoList";

const todos = [
  { id: 1, text: "Вивчити React" },
  { id: 2, text: "Зробити домашнє завдання" },
  { id: 3, text: "Прогулятись" },
];

function App() {
  return (
    <div className="app">
      <h1>Список задач</h1>
      <TodoList todos={todos} />
    </div>
  );
}

export default App;