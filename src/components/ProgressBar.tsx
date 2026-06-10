import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated } from 'react-native';
import { COLORS } from '../constants/theme';

interface ProgressBarProps {
  /** Progress value between 0 and 1 */
  progress: number;
}

/**
 * A thin progress bar with a smooth spring width transition.
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: Math.max(0, Math.min(1, progress)),
      damping: 15,
      mass: 1,
      stiffness: 100,
      useNativeDriver: false, // width style does not support native driver
    }).start();
  }, [progress, animatedValue]);

  const widthStyle = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.fill, { width: widthStyle }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 4,
    width: '100%',
    backgroundColor: '#E6E4DF', // Darker warm-gray track
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
});
