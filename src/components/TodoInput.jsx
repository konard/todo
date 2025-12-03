import { useState } from 'react'
import './TodoInput.css'

function TodoInput({ onAdd }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedValue = inputValue.trim()
    if (trimmedValue) {
      onAdd(trimmedValue)
      setInputValue('')
    }
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Add a new todo..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        aria-label="New todo"
      />
      <button type="submit" className="todo-add-btn" aria-label="Add todo">
        Add
      </button>
    </form>
  )
}

export default TodoInput
