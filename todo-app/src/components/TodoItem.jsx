function TodoItem({ text, onDelete }) {
  return (
    <li className="todo-item">
      {text}
      <button onClick={onDelete} className="delete-btn">
          Видалити
      </button>
    </li>
  );
}

export default TodoItem;