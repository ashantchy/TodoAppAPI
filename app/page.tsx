"use client";

import { useEffect } from "react";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import { useTodoStore } from "@/store/todoStore";
import TodoStats from "@/components/TodoStats";

export default function Home() {
  const fetchTodos = useTodoStore(
    (state) => state.fetchTodos
  );

  const loading = useTodoStore(
    (state) => state.loading
  );

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <main className="max-w-3xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">
        Todo App
      </h1>

      <TodoForm />
      <TodoStats />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <TodoList />
      )}
    </main>
  );
}