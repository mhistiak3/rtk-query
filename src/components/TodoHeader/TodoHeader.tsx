import { useGetAllTodosQuery } from "../../store/features/todo/todo.slice";
const TodoHeader = () => {
  const { data: todos } = useGetAllTodosQuery();

  const safeTodos = todos ?? [];
  const completedCount = safeTodos.filter((todo) => todo.completed).length;
  const totalCount = safeTodos.length;
  const pendingCount = totalCount - completedCount;
  const completionPercentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">My Todos</h1>
          <div className="text-lg font-medium opacity-90">
            {completionPercentage}% Complete
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="text-2xl font-bold">{totalCount}</div>
            <div className="text-sm opacity-90">Total Tasks</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="text-2xl font-bold text-green-300">
              {completedCount}
            </div>
            <div className="text-sm opacity-90">Completed</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="text-2xl font-bold text-yellow-300">
              {pendingCount}
            </div>
            <div className="text-sm opacity-90">Pending</div>
          </div>
        </div>

        {totalCount > 0 && (
          <div className="w-full bg-white/20 rounded-full h-2">
            <div
              className="bg-white rounded-full h-2 transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoHeader;
