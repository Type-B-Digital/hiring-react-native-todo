import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useStore = create(
  persist(
    set => ({
      todos: [],
      isAdd: false,
      selectedItem: null,
      setSelectedItem: state => set({ selectedItem: state }),
      setAdd: state => set({ isAdd: state }),
      addTodo: text =>
        set(state => ({
          todos: [...state.todos, { id: Date.now(), text, completed: false }],
        })),
      deleteTodo: id =>
        set(state => ({
          todos: state.todos.filter(todo => todo.id !== id),
        })),
      editTodo: (id, newText) =>
        set(state => ({
          todos: state.todos.map(todo =>
            todo.id === id ? { ...todo, text: newText } : todo,
          ),
        })),
      toggleTodo: id =>
        set(state => ({
          todos: state.todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo,
          ),
        })),
      clearTodos: () => set({ todos: [] }),
    }),
    {
      name: 'app-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
