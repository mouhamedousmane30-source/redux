import './App.css'
import AddTask from './AddTask'
import ListTask from './ListTask'

function App() {
  return (
    <div className="app">
      <h2>ToDo avec Redux</h2>
      <AddTask />
      <ListTask />
    </div>
  )
}

export default App
