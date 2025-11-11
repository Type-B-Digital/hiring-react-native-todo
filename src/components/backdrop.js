import React, { useEffect } from 'react';
import { Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../theme/theme-context';

const Backdrop = ({ visible, onPress }) => {
  const theme = useTheme();
  const opacity = useSharedValue(0);
  useEffect(() => {
    opacity.value = withTiming(visible ? 0.8 : 0, { duration: 350 });
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const isVisible = visible || opacity.value > 0;

  if (!isVisible) return null;

  return (
    <Animated.View
      style={[theme?.backdrop?.container, animatedStyle]}
      pointerEvents={visible ? 'auto' : 'none'}
    >
      <Pressable onPress={onPress} style={theme?.backdrop?.btn} />
    </Animated.View>
  );
};

export default Backdrop;
