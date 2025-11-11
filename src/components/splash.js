import React, { memo, useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '../theme/theme-context';

const Splash = () => {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const theme = useTheme();

  useEffect(() => {
    opacity.value = withTiming(1, {
      duration: 800,
      easing: Easing.out(Easing.exp),
    });
    scale.value = withTiming(1, {
      duration: 800,
      easing: Easing.out(Easing.exp),
    });

    scale.value = withSequence(
      withTiming(1, { duration: 800 }),
      withRepeat(
        withTiming(1.05, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      ),
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={theme?.splash?.container}>
      <Animated.Text style={[theme?.splash?.logoText, animatedStyle]}>
        tasked
      </Animated.Text>
    </View>
  );
};

export default memo(Splash);
