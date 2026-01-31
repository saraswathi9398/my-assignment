import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import TodoItem from "./TodoItem";
import FilterControls from "./FilterControls";

export default function TodoApp() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text, completed: false, priority: "low" },
    ]);
    setText("");
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="p-4 border rounded">
      <h2 className="font-bold mb-2">Todo App</h2>

      <input
        className="border p-1 mr-2"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button onClick={addTodo} className="bg-blue-500 text-white px-2">
        Add
      </button>

      <FilterControls setFilter={setFilter} />

      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} setTodos={setTodos} todos={todos} />
      ))}
    </div>
  );
}
