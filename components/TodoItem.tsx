"use client";

import { Todo } from "@/types/todo";
import { useTodoStore } from "@/store/todoStore";

interface Props {
  todo: Todo;
}

export default function TodoItem({
  todo,
}: Props) {
  const toggleTodo = useTodoStore(
    (state) => state.toggleTodo
  );

  const removeTodo = useTodoStore(
    (state) => state.removeTodo
  );

  return (
    <div className="flex justify-between border rounded p-4">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo)}
        />

        <span
          className={`ml-3 ${
            todo.completed
              ? "line-through text-gray-500"
              : ""
          }`}
        >
          {todo.todo}
        </span>
      </div>

      <button
        onClick={() => removeTodo(todo.id)}
        className="text-red-500"
      >
        Delete
      </button>
    </div>
  );
}