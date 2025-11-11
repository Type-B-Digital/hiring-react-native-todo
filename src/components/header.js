import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FONTS } from '../theme/fonts';
import { COLORS } from '../theme/colors';

const header = () => {
  return (
    <View
      style={{
        height: 50,
        width: '100%',
        paddingHorizontal: 16,
        zIndex: 15,
        backgroundColor: COLORS.background,
      }}
    >
      <Text
        style={{
          fontFamily: FONTS.bold,
          fontSize: 32,
        }}
      >
        tasked
      </Text>
    </View>
  );
};

export default header;

const styles = StyleSheet.create({});
