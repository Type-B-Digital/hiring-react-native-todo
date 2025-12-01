import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { Todo } from '../types/todo';
import { TodoService } from '../services/TodoService';

interface UseTodosResult {
  todos: Todo[];
  inputValue: string;
  setInputValue: (value: string) => void;
  editingId: string | null;
  editingText: string;
  setEditingText: (text: string) => void;
  addTodo: () => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  startEdit: (id: string, title: string) => void;
  saveEdit: () => void;
  cancelEdit: () => void;
  completedCount: number;
}

export const useTodos = (): UseTodosResult => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    const init = async () => {
      const loaded = await TodoService.loadTodos();
      setTodos(loaded);
    };
    init();
  }, []);

  useEffect(() => {
    TodoService.saveTodos(todos);
  }, [todos]);

  const addTodo = () => {
    if (!inputValue.trim()) {
      Alert.alert('Empty Todo', 'Please enter a todo item');
      return;
    }

    const newTodo = TodoService.createTodo(inputValue);
    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const startEdit = (id: string, title: string) => {
    setEditingId(id);
    setEditingText(title);
  };

  const saveEdit = () => {
    if (!editingText.trim()) {
      Alert.alert('Empty Todo', 'Please enter a todo item');
      return;
    }

    setTodos(
      todos.map(todo =>
        todo.id === editingId ? { ...todo, title: editingText.trim() } : todo
      )
    );
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const completedCount = todos.filter(todo => todo.completed).length;

  return {
    todos,
    inputValue,
    setInputValue,
    editingId,
    editingText,
    setEditingText,
    addTodo,
    deleteTodo,
    toggleTodo,
    startEdit,
    saveEdit,
    cancelEdit,
    completedCount,
  };
};
