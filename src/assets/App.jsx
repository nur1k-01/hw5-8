import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  
  const addTodo = async () => {

    if (!text.trim()) return;

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: text,
          completed: false,
        }),
      }
    );

    const newTodo = await response.json();

    setTodos([newTodo, ...todos]);
    setText("");
  };

  
  const deleteTodo = async (id) => {

    await fetch(
      `https://jsonplaceholder.typicode.com/todos/${id}`,
      {
        method: "DELETE",
      }
    );

    setTodos(todos.filter(todo => todo.id !== id));
  };

  
  const toggleTodo = async (todo) => {

    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          completed: !todo.completed,
        }),
      }
    );

    const updatedTodo = await response.json();

    setTodos(
      todos.map(item =>
        item.id === todo.id
          ? { ...item, completed: updatedTodo.completed }
          : item
      )
    );
  };

  return (
    <div className="container">

      <h1>Todo List</h1>

      <div className="inputBox">
        <input
          type="text"
          placeholder="Введите задачу..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addTodo}>
          Добавить
        </button>
      </div>

      <div className="list">

        {todos.map(todo => (

          <div className="card" key={todo.id}>

            <span
              className={todo.completed ? "done" : ""}
            >
              {todo.title}
            </span>

            <div className="buttons">

              <button
                className="edit"
                onClick={() => toggleTodo(todo)}
              >
                {todo.completed ? "Отменить" : "Готово"}
              </button>

              <button
                className="delete"
                onClick={() => deleteTodo(todo.id)}
              >
                Удалить
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;