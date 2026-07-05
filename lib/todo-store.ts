'use client';

import { useEffect, useState } from 'react';
import { Todo } from '@/types/todo';

interface StoreState {
  todos: Todo[];
}

let globalState: StoreState = {
  todos: [],
};

const listeners: Set<() => void> = new Set();

const notifyListeners = () => {
  listeners.forEach(listener => listener());
};

export const useTodoStore = <T,>(selector: (state: StoreState) => T): T => {
  const [state, setState] = useState<T>(() => selector(globalState));

  useEffect(() => {
    const listener = () => {
      setState(selector(globalState));
    };

    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, [selector]);

  return state;
};

export const todoStoreActions = {
  addTodo: (todo: Todo) => {
    globalState.todos = [...globalState.todos, todo];
    notifyListeners();
  },

  deleteTodo: (id: number) => {
    globalState.todos = globalState.todos.filter(todo => todo.id !== id);
    notifyListeners();
  },

  toggleTodo: (id: number) => {
    globalState.todos = globalState.todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    notifyListeners();
  },

  updateTodo: (id: number, todoText: string) => {
    globalState.todos = globalState.todos.map(todo =>
      todo.id === id ? { ...todo, todo: todoText } : todo
    );
    notifyListeners();
  },

  setTodos: (todos: Todo[]) => {
    globalState.todos = todos;
    notifyListeners();
  },

  getTodoStats: () => {
    const { todos } = globalState;
    return {
      total: todos.length,
      active: todos.filter(todo => !todo.completed).length,
      completed: todos.filter(todo => todo.completed).length,
    };
  },
};

// Extend the hook to include actions
export const useStoreTodos = () => {
  const getTodoStats = useTodoStore((state) => state.todos);
  
  return {
    todos: getTodoStats,
    getTodoStats: todoStoreActions.getTodoStats,
    addTodo: todoStoreActions.addTodo,
    deleteTodo: todoStoreActions.deleteTodo,
    toggleTodo: todoStoreActions.toggleTodo,
    updateTodo: todoStoreActions.updateTodo,
  };
};
