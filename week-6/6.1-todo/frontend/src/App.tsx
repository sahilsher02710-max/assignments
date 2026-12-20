import "./index.css";

import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { useState } from "react";
import { Trash } from "lucide-react";

interface Todo {
  id: number;
  title: string;
}


export function App() {

  const [text, setText] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  function handleAddTodo() {
    if (!text.trim()) return;//not adding empty todos

    const newTodo: Todo = {
      id: Date.now(),
      title: text,
    }
    setTodos((prev) => [...prev, newTodo]);

    setText("")//clear the input box
  }

  function handleDeleteTodo(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }


  return (
    <div className="flex justify-center items-center bg-blue-950 w-screen h-screen">

      <div className="bg-gray-800 min-h-65 rounded-2xl p-4">
        <h1 className="font-bold text-3xl flex justify-center">100xDevs</h1>

        <Input className="mb-2 mt-2" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter a todo..."></Input>
        <Button variant={"secondary"} size={"lg"} onClick={handleAddTodo} className="bg-purple-600 w-full">Add todo</Button>
        <div>
          {todos.map((todo, index) => (
            <div className="bg-gray-600 rounded p-1 mt-1 flex justify-between" key={index}> <span>{todo.title}</span> <Button variant="destructive" size="sm" onClick={() => handleDeleteTodo(todo.id)}><Trash /></Button> </div>
          ))}

        </div>
      </div>
    </div>

  );
}


export default App;
