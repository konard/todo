import { useState } from 'react'
import './TodoItem.css'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)

  const handleEdit = () => {
    const trimmedValue = editValue.trim()
    if (trimmedValue && trimmedValue !== todo.text) {
      onEdit(todo.id, trimmedValue)
    } else {
      setEditValue(todo.text)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setEditValue(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      {isEditing ? (
        <input
          type="text"
          className="todo-edit-input"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span className="todo-text" onDoubleClick={() => setIsEditing(true)}>
          {todo.text}
        </span>
      )}
      <div className="todo-actions">
        {!isEditing && (
          <>
            <button
              className="todo-btn edit-btn"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit "${todo.text}"`}
            >
              ✏️
            </button>
            <button
              className="todo-btn delete-btn"
              onClick={() => onDelete(todo.id)}
              aria-label={`Delete "${todo.text}"`}
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem
