"use client";

import { useTodoStore } from "@/store/todoStore";

const TodoStats = () => {
  const total = useTodoStore((state) => state.totalTodos());
  const completed = useTodoStore((state) => state.completedTodos());
  const pending = useTodoStore((state) => state.pendingTodos());

  return (
    <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-3">
      <div className="rounded-lg border bg-white p-4 shadow">
        <h3 className="text-sm text-gray-500">Total Todos</h3>
        <p className="text-3xl font-bold text-gray-800">{total}</p>
      </div>

      <div className="rounded-lg border bg-green-50 p-4 shadow">
        <h3 className="text-sm text-green-700">Completed</h3>
        <p className="text-3xl font-bold text-green-600">
          {completed}
        </p>
      </div>

      <div className="rounded-lg border bg-yellow-50 p-4 shadow">
        <h3 className="text-sm text-yellow-700">Pending</h3>
        <p className="text-3xl font-bold text-yellow-600">
          {pending}
        </p>
      </div>
    </div>
  );
};

export default TodoStats;