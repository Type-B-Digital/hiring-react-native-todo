import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback } from 'react';
import { COLORS } from '../theme/colors';
import Icon from 'react-native-vector-icons/Feather';
import { FONTS } from '../theme/fonts';
import { useStore } from '../store/store';
import { useTheme } from '../theme/theme-context';
const Task = ({ item }) => {
  const { toggleTodo, setAdd, setSelectedItem, deleteTodo } = useStore();
  const theme = useTheme();
  const onDone = useCallback(() => {
    if (item?.id === undefined) return;
    toggleTodo(item?.id);
  }, []);

  const onToggle = useCallback(
    state => {
      if (item?.completed) {
        deleteTodo(item?.id);
      } else {
        setAdd(true);
        setSelectedItem(item);
      }
    },
    [setAdd, item],
  );

  return (
    <TouchableOpacity onPress={onDone} style={theme?.task?.container}>
      <TouchableOpacity
        activeOpacity={1}
        style={[theme?.task?.btn, item?.completed && theme?.task?.completed, ,]}
      >
        {item?.completed && (
          <Icon name="check" size={18} color={COLORS.white} />
        )}
      </TouchableOpacity>
      <Text
        style={[
          theme?.task?.text,
          item?.completed && theme?.task?.text_completed,
        ]}
      >
        {item?.text}
      </Text>
      <TouchableOpacity
        onPress={onToggle}
        style={[
          theme?.task?.btn2,
          item?.completed && theme?.task?.btn2_completed,
        ]}
      >
        <Icon
          name={item?.completed ? 'trash' : 'edit-2'}
          size={20}
          color={item?.completed ? COLORS?.megenta : COLORS.teal}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default Task;

const styles = StyleSheet.create({});
