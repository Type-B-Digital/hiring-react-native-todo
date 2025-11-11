import { FlatList } from 'react-native';
import React, { memo, useMemo } from 'react';
import Task from '../components/task';
import { useStore } from '../store/store';

const TaskList = () => {
  const { todos } = useStore();

  const sortedTodos = useMemo(() => {
    return [...todos].sort((a, b) => {
      if (a.completed === b.completed) return 0;
      return a.completed ? 1 : -1;
    });
  }, [todos]);

  return (
    <FlatList
      keyExtractor={item => item.id.toString()}
      data={sortedTodos}
      renderItem={({ item }) => <Task item={item} />}
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default memo(TaskList);
