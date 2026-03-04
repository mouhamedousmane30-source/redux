import { createStore } from 'redux'

const ADD_TASK = 'ADD_TASK'
const TOGGLE_TASK = 'TOGGLE_TASK'
const EDIT_TASK = 'EDIT_TASK'
const SET_FILTER = 'SET_FILTER'

export const FILTERS = {
  ALL: 'ALL',
  DONE: 'DONE',
  NOT_DONE: 'NOT_DONE',
}

export const addTask = (description) => ({
  type: ADD_TASK,
  payload: { description },
})

export const toggleTask = (id) => ({
  type: TOGGLE_TASK,
  payload: { id },
})

export const editTask = (id, newDescription) => ({
  type: EDIT_TASK,
  payload: { id, newDescription },
})

export const setFilter = (filter) => ({
  type: SET_FILTER,
  payload: { filter },
})

const initialState = {
  tasks: [],
  filter: FILTERS.ALL,
}

let nextId = 1

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: nextId++,
            description: action.payload.description,
            isDone: false,
          },
        ],
      }
    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, isDone: !t.isDone } : t,
        ),
      }
    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, description: action.payload.newDescription }
            : t,
        ),
      }
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload.filter,
      }
    default:
      return state
  }
}

export const store = createStore(reducer)

