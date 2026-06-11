import React from 'react';
import { StyleSheet, Text, View, Dimensions, Platform } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { COLORS, SHADOWS, TYPOGRAPHY } from '../constants/theme';
import { Food } from '../hooks/useSwipeStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = 120;
const VELOCITY_THRESHOLD = 500;

interface FoodCardProps {
  food: Food;
  isTop: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
}

/**
 * Natural pluralization and mapping helper to match screenshot phrasing: "I love eating salads"
 */
const getFormattedFoodName = (name: string): string => {
  const lower = name.toLowerCase();
  
  if (lower === 'broccoli florets') return 'broccoli';
  if (lower === 'asparagus spears') return 'asparagus';
  if (lower === 'crisp cucumber') return 'cucumbers';
  if (lower === 'garlic shrimp') return 'shrimp';
  
  // Pluralize common singular items
  if (
    lower.endsWith('s') || 
    lower.endsWith('y') || 
    lower.includes('bread') || 
    lower.includes('rice') || 
    lower.includes('yogurt') || 
    lower.includes('pasta') || 
    lower.includes('oats') || 
    lower.includes('chocolate') || 
    lower.includes('steak') || 
    lower.includes('salmon') || 
    lower.includes('tofu') || 
    lower.includes('tuna') || 
    lower.includes('turkey') ||
    lower.includes('dahl') ||
    lower.includes('pudding')
  ) {
    return lower;
  }
  
  return `${lower}s`;
};

/**
 * Dark glassmorphic text-based food card with circular emoji frame.
 */
export const FoodCard: React.FC<FoodCardProps> = ({ food, isTop, onSwipeLeft, onSwipeRight }) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const context = useSharedValue({ x: 0, y: 0 });

  // Reset card translation when a new food card is rendered
  React.useEffect(() => {
    translateX.value = 0;
    translateY.value = 0;
  }, [food.id, translateX, translateY]);

  // Pan gesture definition
  const panGesture = Gesture.Pan()
    .enabled(isTop)
    .onStart(() => {
      context.value = { x: translateX.value, y: translateY.value };
    })
    .onUpdate((event) => {
      translateX.value = context.value.x + event.translationX;
      translateY.value = context.value.y + event.translationY;
    })
    .onEnd((event) => {
      if (event.translationX > SWIPE_THRESHOLD || event.velocityX > VELOCITY_THRESHOLD) {
        // Swipe Right (Like)
        translateX.value = withSpring(SCREEN_WIDTH * 1.5, { velocity: event.velocityX }, (isFinished) => {
          if (isFinished) {
            runOnJS(onSwipeRight)();
          }
        });
      } else if (event.translationX < -SWIPE_THRESHOLD || event.velocityX < -VELOCITY_THRESHOLD) {
        // Swipe Left (Pass)
        translateX.value = withSpring(-SCREEN_WIDTH * 1.5, { velocity: event.velocityX }, (isFinished) => {
          if (isFinished) {
            runOnJS(onSwipeLeft)();
          }
        });
      } else {
        // Snap Back
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  // Top card styles with rotation
  const animatedCardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-SCREEN_WIDTH * 0.5, 0, SCREEN_WIDTH * 0.5],
      [-20, 0, 20],
      'clamp'
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  // Green overlay style
  const animatedLikeStyle = useAnimatedStyle(() => {
    const opacity = interpolate(translateX.value, [0, 80], [0, 1], 'clamp');
    return { opacity };
  });

  // Red overlay style
  const animatedPassStyle = useAnimatedStyle(() => {
    const opacity = interpolate(translateX.value, [-80, 0], [1, 0], 'clamp');
    return { opacity };
  });

  const formattedName = getFormattedFoodName(food.name);

  const cardContent = (
    <View style={styles.cardInner}>
      
      {/* Centered Emoji Circle */}
      <View style={styles.emojiCircle}>
        <Text style={styles.emoji}>{food.emoji}</Text>
      </View>

      {/* Styled Phrasing */}
      <Text style={styles.headline}>
        I love eating {formattedName}
      </Text>

      {/* Love It Badge Overlay */}
      <Animated.View style={[styles.overlay, styles.likeOverlay, animatedLikeStyle]}>
        <View style={[styles.badge, styles.likeBadge]}>
          <Text style={styles.likeBadgeText}>❤ LOVE IT</Text>
        </View>
      </Animated.View>

      {/* Pass Badge Overlay */}
      <Animated.View style={[styles.overlay, styles.passOverlay, animatedPassStyle]}>
        <View style={[styles.badge, styles.passBadge]}>
          <Text style={styles.passBadgeText}>✕ PASS</Text>
        </View>
      </Animated.View>

    </View>
  );

  if (!isTop) {
    return (
      <View style={[styles.card, styles.underCard]}>
        {cardContent}
      </View>
    );
  }

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedCardStyle]}>
        {cardContent}
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: COLORS.surface,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.soft,
  },
  underCard: {
    transform: [{ scale: 0.94 }, { translateY: 16 }],
    opacity: 0.7,
    zIndex: -1,
  },
  cardInner: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emojiCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emoji: {
    fontSize: 48,
  },
  headline: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 34,
    paddingHorizontal: 16,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 28,
  },
  likeOverlay: {
    backgroundColor: COLORS.likeTint,
  },
  passOverlay: {
    backgroundColor: COLORS.passTint,
  },
  badge: {
    borderWidth: 3,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  likeBadge: {
    borderColor: COLORS.likeBorder,
    transform: [{ rotate: '-12deg' }],
  },
  passBadge: {
    borderColor: COLORS.passBorder,
    transform: [{ rotate: '12deg' }],
  },
  likeBadgeText: {
    color: COLORS.likeBorder,
    fontSize: 20,
    fontWeight: '900',
    fontFamily: TYPOGRAPHY.fontFamilySans,
  },
  passBadgeText: {
    color: COLORS.passBorder,
    fontSize: 20,
    fontWeight: '900',
    fontFamily: TYPOGRAPHY.fontFamilySans,
  },
});
