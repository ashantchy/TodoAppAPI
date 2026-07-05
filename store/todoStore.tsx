import { create } from "zustand";
import { Todo } from "@/types/todo";
import * as TodoService from "@/services/todoServie";

interface TodoStore {
  todos: Todo[];
  loading: boolean;

  fetchTodos: () => Promise<void>;

  createTodo: (todo: string) => Promise<void>;

  toggleTodo: (todo: Todo) => Promise<void>;

  removeTodo: (id: number) => Promise<void>;

  // Selectors
  totalTodos: () => number;
  completedTodos: () => number;
  pendingTodos: () => number;
}

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  loading: false,

  fetchTodos: async () => {
    set({ loading: true });

    const data = await TodoService.getTodos();

    set({
      todos: data.todos,
      loading: false,
    });
  },

  createTodo: async (todo) => {
    const newTodo = await TodoService.addTodo(todo);

    set((state) => ({
      todos: [newTodo, ...state.todos],
    }));
  },

  toggleTodo: async (todo) => {
    const updated = await TodoService.updateTodo(
      todo.id,
      !todo.completed
    );

    set((state) => ({
      todos: state.todos.map((item) =>
        item.id === updated.id ? updated : item
      ),
    }));
  },

  removeTodo: async (id) => {
    await TodoService.deleteTodo(id);

    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    }));
  },

  // Selectors
  totalTodos: () => get().todos.length,

  completedTodos: () =>get().todos.filter((todo) => todo.completed).length,

  pendingTodos: () =>get().todos.filter((todo) => !todo.completed).length,
}));