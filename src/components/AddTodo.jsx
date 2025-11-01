import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

function AddTodo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (input.trim() === "") return; // empty input handle
    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <div className="flex justify-center mt-16">
      <form
        onSubmit={addTodoHandler}
        className="flex w-full max-w-md items-center gap-3 bg-gray-900 p-4 rounded-2xl shadow-lg border border-gray-700"
      >
        <input
          type="text"
          className="flex-1 bg-gray-800 text-gray-100 placeholder-gray-400 border border-gray-700 rounded-xl px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
          placeholder="📝 Add a new todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded-xl transition duration-200 shadow-md hover:shadow-indigo-500/30 active:scale-95"
        >
          Add
        </button>
      </form>
    </div>
  );
}

export default AddTodo;
