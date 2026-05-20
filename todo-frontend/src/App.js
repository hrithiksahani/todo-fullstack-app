import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const API = "http://localhost:8081/api/todos";

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const response = await axios.get(API);
    setTodos(response.data);
  };

  const addTodo = async () => {

    if (!task.trim()) return;

    await axios.post(API, {
      task: task,
      completed: false
    });

    setTask("");
    fetchTodos();
  };

  const toggleTodo = async (todo) => {

    await axios.put(`${API}/${todo.id}`, {
      ...todo,
      completed: !todo.completed
    });

    fetchTodos();
  };

  const deleteTodo = async (id) => {

    await axios.delete(`${API}/${id}`);

    fetchTodos();
  };

  return (
    <div className="container">

      <h1>Todo App</h1>

      <div className="input-section">

        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTodo}>
          Add
        </button>

      </div>

      {todos.map((todo) => (

        <div className="todo" key={todo.id}>

          <span
            onClick={() => toggleTodo(todo)}
            className={todo.completed ? "completed" : ""}
          >
            {todo.task}
          </span>

          <button onClick={() => deleteTodo(todo.id)}>
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default App;