import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { TypeTodo } from "../constants/TBDTypes";

type TodoState = {
  todos: TypeTodo[];
  add: (title: string) => void;
  toggle: (id: string) => void;
  edit: (id: string, title: string) => void;
  remove: (id: string) => void;
};

export const useTodoStore = create<TodoState>()(
  persist(
    (set, get) => ({
      todos: [],
      add: (title) =>
        set({
          todos: [
            { id: String(new Date().getTime()), title, status: false, createdAt: new Date() },
            ...get().todos,
          ],
        }),
      toggle: (id) =>
        set({
          todos: get().todos.map((t) => (t.id === id ? { ...t, status: !t.status } : t)),
        }),
      edit: (id, title) =>
        set({
          todos: get().todos.map((t) => (t.id === id ? { ...t, title: title, updatedAt: new Date() } : t)),
        }),
      remove: (id) => set({ todos: get().todos.filter((t) => t.id !== id) })
    }),
    {
      name: "tasked",
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);