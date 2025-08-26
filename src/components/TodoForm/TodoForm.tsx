import { useState } from "react";
import PlusIcon from "../Icons/PlusIcon";
import { useAddTodoMutation } from "../../store/features/todo/todo.slice";

const TodoForm = () => {
  const [todo, setTodo] = useState("");
  const [userId, setUserId] = useState(1);

  const [addTodo, result] = useAddTodoMutation();
  const loading = result?.isLoading;

  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (todo.trim()) {
      addTodo({
        userId,
        todo: todo.trim(),
        completed: false,
      });
      setTodo("");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Add New Todo
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-grow">
              <label
                htmlFor="todo"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Todo Description
              </label>
              <input
                id="todo"
                type="text"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                placeholder="What needs to be done?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                disabled={loading}
              />
            </div>
            <div className="w-32">
              <label
                htmlFor="userId"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                User ID
              </label>
              <input
                id="userId"
                type="number"
                value={userId}
                onChange={(e) => setUserId(Number(e.target.value))}
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                disabled={loading}
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={!todo.trim() || loading}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            <PlusIcon />
            {loading ? "Adding..." : "Add Todo"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TodoForm;
