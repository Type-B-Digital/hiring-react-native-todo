import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { useTodos } from './hooks/useTodos';
import { Header } from './components/Header';
import { InputBar } from './components/InputBar';
import { TodoList } from './components/TodoList';
import { AddTodoModal } from './components/AddTodoModal';
import { EditTodoModal } from './components/EditTodoModal';
import { DeleteTodoModal } from './components/DeleteTodoModal';

export default function App() {
  const {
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
  } = useTodos();

  const [addModalVisible, setAddModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const handleOpenAddModal = () => {
    setAddModalVisible(true);
  };

  const handleCloseAddModal = () => {
    setAddModalVisible(false);
    setInputValue('');
  };

  const handleAddTodo = () => {
    addTodo();
    handleCloseAddModal();
  };

  const handleOpenDeleteModal = (id: string) => {
    setDeleteTargetId(id);
    setDeleteModalVisible(true);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      deleteTodo(deleteTargetId);
      setDeleteModalVisible(false);
      setDeleteTargetId(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteModalVisible(false);
    setDeleteTargetId(null);
  };

  const handleEditTodo = (id: string, title: string) => {
    startEdit(id, title);
  };

  const handleSaveEdit = () => {
    saveEdit();
  };

  const handleCancelEdit = () => {
    cancelEdit();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header completedCount={completedCount} totalCount={todos.length} />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={handleOpenDeleteModal}
          onEdit={handleEditTodo}
        />
        <InputBar
          onAddPress={handleOpenAddModal}
          disabled={editingId !== null}
        />
        <AddTodoModal
          visible={addModalVisible}
          value={inputValue}
          onChangeText={setInputValue}
          onAdd={handleAddTodo}
          onClose={handleCloseAddModal}
        />
        <EditTodoModal
          visible={editingId !== null}
          value={editingText}
          onChangeText={setEditingText}
          onSave={handleSaveEdit}
          onCancel={handleCancelEdit}
        />
        <DeleteTodoModal
          visible={deleteModalVisible}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});