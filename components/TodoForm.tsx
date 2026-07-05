"use client";

import { useState } from "react";
import { useTodoStore } from "@/store/todoStore";

export default function TodoForm() {
  const [todo, setTodo] = useState("");

  const createTodo = useTodoStore(
    (state) => state.createTodo
  );

  const submit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!todo.trim()) return;

    await createTodo(todo);

    setTodo("");
  };

  return (
    <form
      onSubmit={submit}
      className="flex gap-3 mb-8"
    >
      <input
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        className="border p-3 flex-1 rounded"
        placeholder="Enter todo..."
      />

      <button
        className="bg-blue-600 text-white px-5 rounded"
      >
        Add
      </button>
    </form>
  );
}