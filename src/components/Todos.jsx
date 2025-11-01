import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'

function Todos() {
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  return (
    <div className="w-full max-w-md mx-auto mt-10 bg-gray-900 shadow-lg rounded-2xl p-6">
      <h2 className="text-2xl font-semibold text-center text-indigo-400 mb-6">
        📝 Your Todos
      </h2>

      {todos.length === 0 ? (
        <p className="text-gray-400 text-center italic">No todos yet. Add one!</p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-gray-800 hover:bg-gray-750 transition-all duration-200 px-4 py-3 rounded-xl shadow-md border border-gray-700"
            >
              <span className="text-gray-100 text-lg font-medium">{todo.text}</span>

              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="text-white bg-red-500 hover:bg-red-600 transition-all duration-200 rounded-lg p-2 flex items-center justify-center shadow-md hover:scale-105"
                title="Delete todo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21
                       c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673
                       a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0
                       01-2.244-2.077L4.772 5.79m14.456 0a48.108
                       48.108 0 00-3.478-.397m-12 .562
                       c.34-.059.68-.114 1.022-.165m0
                       0a48.11 48.11 0 013.478-.397m7.5
                       0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964
                       51.964 0 00-3.32 0c-1.18.037-2.09
                       1.022-2.09 2.201v.916m7.5 0a48.667
                       48.667 0 00-7.5 0"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Todos
