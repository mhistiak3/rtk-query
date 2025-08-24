import { useEffect, useState } from "react";
import TodoFilters from "./components/TodoFilters/TodoFilters";
import TodoForm from "./components/TodoForm/TodoForm";
import TodoHeader from "./components/TodoHeader/TodoHeader";
import TodoList from "./components/TodoList/TodoList";
import type { Todo } from "./types/todo";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get("https://dummyjson.com/todos")
      .then((response) => {
        setTodos(response?.data?.todos);
      })
      .catch((error) => {
        console.log("Error: " + error.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></span>
      </div>
    );
  }


  return (
    <main>
      <TodoHeader todos={todos} />
      <TodoForm />
      <TodoFilters />
      <TodoList todos={todos} />
    </main>
  );
}

export default App;
