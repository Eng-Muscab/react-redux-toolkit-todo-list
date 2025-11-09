import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, editTodo } from "./toolkits/todoSlice";
import { Pencil, Plus, Trash } from "lucide-react";
import toast from "react-hot-toast";

function App() {
  const [Text, setText] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);

  const handleAddTodo = () => {
    if (Text) dispatch(addTodo(Text));
    setText("");
  };

  const handleDeleteTodo = (id) => {
    toast(
      (t) => (
        <div className="flex flex-col space-y-3">
          <p className="font-medium">Are you sure to delete this todo?</p>
          <div className="flex space-x-2 justify-end">
            <button
              onClick={() => {
                dispatch(deleteTodo(id));
                toast.success("Todo deleted successfully");
                toast.dismiss(t.id);
              }}
              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
            >
              Yes, Delete
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity,
      }
    );
  };

  const handleEditTodo = (id) => {
    setText(todos.find((todo) => todo.id === id).text);
    setEditId(id);
  };

  return (
    <div className="min-h-screen flex justify-center items-center w-full bg-gray-100">
      <div className="bg-white rounded-2xl shadow p-3 w-96">
        <div className="p-3">
          <h1 className="text-2xl p-3 font-bold">Redux Todo App</h1>
          <div className="flex m-3">
            <input
              type="text"
              value={Text}
              onChange={(e) => setText(e.target.value)}
              className="outline-none px-3 py-2 border border-gray-200 rounded text-black w-full"
              placeholder="Add New Todo"
            />
            <button
              className="px-3 py-2 ml-1 cursor-pointer bg-purple-300 hover:bg-purple-400 transition-colors rounded text-white font-bold"
              onClick={handleAddTodo}
            >
              
              Add
            </button>
          </div>

          <div className="p-3">
            <ul>
              {todos.map((todo) => (
                <li key={todo.id} className="py-1">
                  <div className="flex justify-between gap-3 bg-gray-200 p-1.5 rounded">
                    {
                      todo.id === editId ? (
                        <input
                          type="text"
                          value={Text}
                          onChange={(e) => setText(e.target.value)}
                          className="outline-none px-3 py-2 border border-gray-200 rounded text-black w-full"
                          placeholder="Add New Todo"
                        />
                      ) : (
                        <p>{todo.text}</p>
                      )
                    }
                    <div className="flex justify-between gap-2">
                      <button className="px-2 py-1 cursor-pointer bg-green-300 hover:bg-green-400 transition-colors rounded text-white font-bold">
                        <Pencil
                          className="w-4"
                          onClick={() => handleEditTodo(todo.id)}
                        />
                      </button>
                      <button className="px-2 py-1 cursor-pointer bg-red-300 hover:bg-red-400 transition-colors rounded text-white font-bold">
                        <Trash
                          className="w-4"
                          onClick={() => handleDeleteTodo(todo.id)}
                        />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3">
            <p className="text-sm text-gray-500">Total Todos: {todos.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
