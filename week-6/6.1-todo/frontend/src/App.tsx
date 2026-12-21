import "./index.css";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { useEffect, useState } from "react";
import { Trash } from "lucide-react";

interface Todo {
  _id: string;
  title: string;
}
const API_URL = "http://localhost:3001";

export function App() {

  const [text, setText] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  // get all todo
  async function fetchTodos() {
    try {
      const response = await fetch(`${API_URL}/todos`)

      if (!response.ok) {
        throw new Error("Failed to fetch todos")
      }

      const data = await response.json()

      setTodos(data.todos);
      // setText("");
    } catch (error) {
      console.error(error);
    }
  }

  // fetch todos when components mouts
  useEffect(() => {
    fetchTodos()
  }, [])


  async function handleAddTodo() {
    if (!text.trim()) return;//not adding empty todos
    try {
      const res = await fetch(`${API_URL}/todo`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: text,
        }),
      })
      if (!res.ok) {
        throw new Error("Failed to add todo")
      }
       await fetchTodos();
      setText("")//clear the input box
    } catch (error) {
      console.log(error)
    }
    // const newTodo: Todo = {
    //   id: Date.now(),
    //   title: text,
    // }
  }


  // delete todo
  async function handleDeleteTodo(id: string) {
    try {
      const res = await fetch(`${API_URL}/todo/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) {
        throw new Error("Failed to delete todo")
      }
      setTodos((prev) => prev.filter((todo) => todo._id !== id))
    } catch (error) {
      console.error(error);
    }
  }


  return (
    <div className="flex justify-center items-center bg-indigo-950  w-screen h-screen">

      <div className="bg-gray-800 min-h-65 rounded-2xl p-4">
        <h1 className="font-bold text-3xl flex justify-center">100xDevs</h1>

        <Input className="mb-2 mt-2" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter a todo..."></Input>
        <Button variant={"secondary"} size={"lg"} onClick={handleAddTodo} className="bg-purple-600 w-full">Add todo</Button>
        <div>
          {todos.map((todo) => (
            <div
              className="bg-gray-600 rounded p-1 mt-1 flex justify-between"
              key={todo._id}
            > <span>{todo.title}</span>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDeleteTodo(todo._id)}>
                <Trash />
              </Button> </div>
          ))}

        </div>
      </div>
    </div>

  );
}


export default App;
