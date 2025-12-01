import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface HeaderProps {
  completedCount: number;
  totalCount: number;
}

export const Header: React.FC<HeaderProps> = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>tasked</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#000',
    letterSpacing: -1,
  },
});