import { useState } from "react";
import type { Todo } from "../../types/todo";
import CancelIcon from "../Icons/CancelIcon";
import CheckIcon from "../Icons/CheckIcon";
import DeleteIcon from "../Icons/DeleteIcon";
import EditIcon from "../Icons/EditIcon";
import SaveIcon from "../Icons/SaveIcon";
import {
  useDeleteTodoMutation,
  useLazyGetTodoQuery,
} from "../../store/features/todo/todo.slice";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onEdit: (id: number, todo: string) => void;
}

const TodoItem = ({ todo, onToggle, onEdit }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.todo);
  const [showPopup, setShowPopup] = useState(false);
  // hooks from rtk
  const [trigger, remainingData] = useLazyGetTodoQuery();
  const [deleteTodoFn, result] = useDeleteTodoMutation();


  if (result?.isSuccess) {
    alert("Deleted");
  }

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.todo);
  };

  const handleSave = () => {
    if (editText.trim() !== "") {
      onEdit(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.todo);
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  const handleTitleClick = () => {
    trigger(todo.id);
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const popupTodo = remainingData?.data;



  if (remainingData?.isError) {
    return (
      <div className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
        {"data" in (remainingData?.error ?? {}) &&
          (remainingData?.error as { data?: { message?: string } })?.data
            ?.message}
      </div>
    );
  }
  return (
    <div
      className={`group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 ${
        todo.completed ? "bg-gray-50" : ""
      }`}
    >
      <div className="flex items-center gap-4">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            todo.completed
              ? "bg-green-500 border-green-500 text-white"
              : "border-gray-300 hover:border-green-400"
          }`}
        >
          {todo.completed && <CheckIcon />}
        </button>

        {/* Content */}
        <div className="flex-grow min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyPress}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          ) : (
            <div className="flex flex-col gap-1">
              <p
                className={`text-lg font-medium transition-all duration-200 cursor-pointer ${
                  todo.completed
                    ? "line-through text-gray-500"
                    : "text-gray-800"
                }`}
                onClick={handleTitleClick}
              >
                {todo.todo}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>User ID: {todo.userId}</span>
                <span>ID: {todo.id}</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    todo.completed
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {todo.completed ? "Completed" : "Pending"}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
                title="Save"
              >
                <SaveIcon />
              </button>
              <button
                onClick={handleCancel}
                className="p-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                title="Cancel"
              >
                <CancelIcon />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleEdit}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                title="Edit"
              >
                <EditIcon />
              </button>
              <button
                onClick={() => deleteTodoFn(todo.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                title="Delete"
              >
                <DeleteIcon />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Popup */}
      {showPopup && !remainingData?.isError && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className="bg-white rounded-xl p-6 shadow-lg min-w-[300px]">
            {remainingData?.isLoading ? (
              <div className="bg-red-400">
                <div className="animate-spin"></div>
              </div>
            ) : (
              <>
                {" "}
                <h2 className="text-xl font-bold mb-2">Todo Details</h2>
                <p className="mb-2">
                  <strong>Title:</strong> {popupTodo?.todo}
                </p>
                <p className="mb-2">
                  <strong>User ID:</strong> {popupTodo?.userId}
                </p>
                <p className="mb-2">
                  <strong>ID:</strong> {popupTodo?.id}
                </p>
                <p className="mb-2">
                  <strong>Status:</strong>{" "}
                  {popupTodo?.completed ? "Completed" : "Pending"}
                </p>
                <button
                  onClick={handleClosePopup}
                  className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
