import { useState } from "react";

function TodoItem({ todo, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(todo.title);

  const handleSave = () => {
    onEdit(todo.id, value);
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      {isEditing ? (
        <>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button onClick={handleSave}>Зберегти</button>
        </>
      ) : (
        <>
          {todo.title}
          <div>
            <button onClick={() => setIsEditing(true)}>Редагувати</button>
            <button onClick={() => onDelete(todo.id)}>Видалити</button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;