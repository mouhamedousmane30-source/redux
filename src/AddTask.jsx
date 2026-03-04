import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from './store'

const AddTask = () => {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    dispatch(addTask(input.trim()))
    setInput('')
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        placeholder="Nouvelle tâche..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Ajouter</button>
    </form>
  )
}

export default AddTask

