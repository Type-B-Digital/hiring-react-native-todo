import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ToDoScreen = () => {
  return (
    <View style={styles.container}>
      <Text>ToDo Screen</Text>
    </View>
  );
};

export default ToDoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#121212',
  },
});
