import { useSelector, useDispatch } from 'react-redux'
import Task from './Task'
import { FILTERS, setFilter } from './store'

const ListTask = () => {
  const dispatch = useDispatch()
  const tasks = useSelector((state) => state.tasks)
  const filter = useSelector((state) => state.filter)

  const filteredTasks = tasks.filter((t) => {
    if (filter === FILTERS.DONE) return t.isDone
    if (filter === FILTERS.NOT_DONE) return !t.isDone
    return true
  })

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <button
          onClick={() => dispatch(setFilter(FILTERS.ALL))}
          disabled={filter === FILTERS.ALL}
        >
          Toutes
        </button>
        <button
          onClick={() => dispatch(setFilter(FILTERS.DONE))}
          disabled={filter === FILTERS.DONE}
          style={{ marginLeft: '0.5rem' }}
        >
          Fait
        </button>
        <button
          onClick={() => dispatch(setFilter(FILTERS.NOT_DONE))}
          disabled={filter === FILTERS.NOT_DONE}
          style={{ marginLeft: '0.5rem' }}
        >
          Pas fait
        </button>
      </div>

      <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
        {filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </ul>
    </div>
  )
}

export default ListTask

