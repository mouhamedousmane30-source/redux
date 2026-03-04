import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleTask, editTask } from './store'

const Task = ({ task }) => {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(task.description)

  const handleToggle = () => {
    dispatch(toggleTask(task.id))
  }

  const handleSave = () => {
    if (!text.trim()) return
    dispatch(editTask(task.id, text.trim()))
    setIsEditing(false)
  }

  return (
    <li style={{ marginBottom: '0.5rem' }}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
        style={{ marginRight: '0.5rem' }}
      />

      {isEditing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ marginRight: '0.5rem' }}
          />
          <button onClick={handleSave}>Sauver</button>
          <button onClick={() => setIsEditing(false)}>Annuler</button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: task.isDone ? 'line-through' : 'none',
              marginRight: '0.5rem',
            }}
          >
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Modifier</button>
        </>
      )}
    </li>
  )
}

export default Task

