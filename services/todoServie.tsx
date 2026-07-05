import { api } from "@/lib/axios";
import { Todo, TodoResponse } from "@/types/todo";

export const getTodos = async (): Promise<TodoResponse> => {
  const { data } = await api.get("/todos");
  return data;
};

export const addTodo = async (
  todo: string
): Promise<Todo> => {
  const { data } = await api.post("/todos/add", {
    todo,
    completed: false,
    userId: 1,
  });

  return data;
};

export const updateTodo = async (
  id: number,
  completed: boolean
): Promise<Todo> => {
  const { data } = await api.put(`/todos/${id}`, {
    completed,
  });

  return data;
};

export const deleteTodo = async (id: number) => {
  const  response  = await api.delete(`/todos/${id}`);
  return response.data;
};