import { useGetAllTodosQuery } from "../../store/features/api.slice";
import type { Todo } from "../../types/todo";
import TodoItem from "./TodoItem";

interface TodoListProps {
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, todo: string) => void;
}

const TodoList = ({ onToggle, onDelete, onEdit }: TodoListProps) => {
  const { data: todos, isLoading: loading } = useGetAllTodosQuery();
console.log(todos);

  if (loading) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-20 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%] animate-pulse rounded-xl"
            />
          ))}
        </div>
      </div>
    );
  }

  if (todos?.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center py-16 px-5">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">
            No todos yet
          </h3>
          <p className="text-gray-600">Add your first todo to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="space-y-3">
        {(Array.isArray(todos) ? todos : []).map((todo: Todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
