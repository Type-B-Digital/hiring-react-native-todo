import React, { memo, useCallback } from 'react';
import { Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddButton from '../components/add-button';
import InputTask from '../components/input-task';
import Backdrop from '../components/backdrop';
import useTimer from '../hooks/useTimer';
import Splash from '../components/splash';
import TaskList from '../components/task-list';
import { useTheme } from '../theme/theme-context';
import { useStore } from '../store/store';
const Home = () => {
  const theme = useTheme();
  const { isAdd, setAdd, setSelectedItem } = useStore();
  const { loading } = useTimer(1000);
  const onToggle = useCallback(
    state => {
      setAdd(state);
      Keyboard.dismiss();
      setSelectedItem(null);
    },
    [setAdd],
  );
  if (loading) return <Splash />;

  return (
    <SafeAreaView style={theme?.home.home_container}>
      <Backdrop visible={isAdd} onPress={() => onToggle(false)} />
      <InputTask isAdd={isAdd} onPress={onToggle} />
      <TaskList />
      <AddButton onPress={onToggle} isAdd={isAdd} />
    </SafeAreaView>
  );
};

export default memo(Home);
