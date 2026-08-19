import { useState, useEffect } from "react"
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const [input, setinput] = useState("")
  const [Todos, setTodo] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [editIndex, setEditIndex] = useState(null)
  const [error, seterror] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    if (input.trim() === "") {
      seterror("Please enter a task");
      return;
    }

    setTodo([...Todos,
    {
      text: input.trim(),
      completed: false
    }
    ])
    setinput("");
    seterror("");
  };

  const toggleTodo = (index) => {
    const updatedTodos = [...Todos];

    updatedTodos[index].completed = !updatedTodos[index].completed;

    setTodo(updatedTodos);
  };

  const filteredTodos = Todos
    .map((todo, index) => ({
      ...todo,
      originalIndex: index
    }))
    .filter((todo) => {
      if (filter === "active") {
        return !todo.completed;
      }

      if (filter === "completed") {
        return todo.completed;
      }

      return true;
    });


  const deleteTodo = (index) => {
    setTodo(Todos.filter((_, i) => i !== index))
  }

  const editTodo = (index) => {
    setinput(Todos[index].text)
    setEditIndex(index)
  }

  const updateTodo = () => {
    if (input.trim() === "") return;

    const updatedTodos = Todos.map((todo, i) =>
      i === editIndex
        ? {
          ...todo,
          text: input
        }
        : todo
    );

    setTodo(updatedTodos);
    setinput("");
    setEditIndex(null);
    seterror("");
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(Todos));
  }, [Todos]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className='flex flex-col items-center w-full max-w-lg bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden'>
        <h1 className='font-bold text-3xl p-6' >Todo App</h1>
        <p className="text-gray-600 mb-4">
          Total: {Todos.length} | Active:{" "}
          {Todos.filter(todo => !todo.completed).length} | Completed:{" "}
          {Todos.filter(todo => todo.completed).length}
        </p>
        <div className='flex  items-center justify-center gap-4'>
          <p className='bg-yellow-50 border rounded-md px-3 py-2 w-80'>
            <input
              value={input}
              onChange={(e) => setinput(e.target.value)}

              type="Text" placeholder='Enter task ....' />
          </p>
          {editIndex === null ? <button onClick={addTodo}
            className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-700 ">
            Add 🚀
          </button> : (
            <button
              onClick={updateTodo}
              className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-700"
            >
              Update ✏️
            </button>
          )}


        </div >
        {error && (
          <p className="text-red-500 mt-2 text-xl ">
            {error}
          </p>
        )}
        <h1 className=" mt-5 mb-2 w-full ml-20 text-2xl font-bold">My Todo List</h1>
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={`text-white px-3 py-2 rounded-lg ${filter === "all" ? "bg-blue-800" : "bg-blue-500"
              }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("active")}
            className={`text-white px-3 py-2 rounded-lg ${filter === "active" ? "bg-yellow-700" : "bg-yellow-500"
              }`}
          >
            Active
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`text-white px-3 py-2 rounded-lg ${filter === "completed" ? "bg-green-700" : "bg-green-500"
              }`}
          >
            Completed
          </button>
        </div>
        <div className="font-bold text-xl w-full ml-20 mb-5 max-h-60 overflow-y-auto">
          {filteredTodos.map((todo) => (
            <div
              key={todo.originalIndex}
              className="flex items-center gap-2"
            >
              <input
                type="checkbox"
                id={`Todo-${todo.originalIndex}`}
                checked={todo.completed}
                onChange={() => toggleTodo(todo.originalIndex)}
              />

              <label htmlFor={`Todo-${todo.originalIndex}`}>
                {todo.text}
              </label>

              <button onClick={() => deleteTodo(todo.originalIndex)}>
                <i className="fa-solid fa-trash"></i>
              </button>

              <button onClick={() => editTodo(todo.originalIndex)}>
                <i className="fa-solid fa-pen-to-square"></i>
              </button>
            </div>
          ))}


      </div>
          <button onClick={() => setTodo([])}
            className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-700 mb-4"
          >Clear ALL</button>
        </div>

    </div>
  )
}

export default App
