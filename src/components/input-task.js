import React, { memo, useEffect, useRef, useState, useCallback } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { COLORS } from '../theme/colors';
import { FONTS } from '../theme/fonts';
import Icon from 'react-native-vector-icons/Feather';
import { useStore } from '../store/store';
import { useTheme } from '../theme/theme-context';

const InputTask = ({ isAdd = false, onPress }) => {
  const theme = useTheme();
  const { addTodo, selectedItem, editTodo, setAdd, setSelectedItem } =
    useStore();

  const inputRef = useRef(null);
  const [text, setText] = useState('');
  useEffect(() => {
    if (
      isAdd &&
      selectedItem?.text !== '' &&
      selectedItem?.text !== undefined
    ) {
      setText(selectedItem?.text);
    }
  }, [selectedItem]);

  useEffect(() => {
    if (isAdd && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAdd]);

  const onAdd = useCallback(() => {
    if (!text.trim()) return;
    if (selectedItem?.id !== undefined) {
      editTodo(selectedItem?.id, text.trim());
    } else {
      addTodo(text.trim());
    }
    setText('');
    setSelectedItem(null);
    setAdd(false);
    Keyboard.dismiss();
    if (inputRef.current) inputRef.current.clear();
  }, [text, addTodo, selectedItem, setAdd]);

  if (!isAdd) return null;

  return (
    <View style={theme?.input?.container}>
      <TouchableWithoutFeedback
        onPress={() => onPress(false)}
        accessible={false}
      >
        <TextInput
          ref={inputRef}
          style={theme?.input?.input}
          multiline
          placeholder="Add task"
          placeholderTextColor={COLORS.placeholder}
          returnKeyType="done"
          onChangeText={setText}
          value={text}
          onSubmitEditing={onAdd}
        />
      </TouchableWithoutFeedback>

      <TouchableOpacity onPress={onAdd} style={theme?.input?.btn}>
        <Icon name={'plus'} size={20} color={COLORS.teal} />
      </TouchableOpacity>
    </View>
  );
};

export default memo(InputTask);
