import React, { memo, useEffect } from 'react';
import { TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/Feather';
import { useTheme } from '../theme/theme-context';

const AddButton = ({ onPress, isAdd = false }) => {
  const translateY = useSharedValue(0);
  const theme = useTheme();
  useEffect(() => {
    const offset = isAdd ? 324 : 0;
    translateY.value = withTiming(-offset, {
      duration: 300,
      easing: Easing.out(Easing.exp),
    });
  }, [isAdd]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[theme?.add?.container, animatedStyle]}>
      <TouchableOpacity
        onPress={() => onPress(isAdd ? false : true)}
        activeOpacity={0.8}
        style={theme?.add?.btn}
      >
        <Icon name={isAdd ? 'x' : 'plus'} size={24} color="white" />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default memo(AddButton);
