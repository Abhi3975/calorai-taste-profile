import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Animated, SafeAreaView, Platform, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS, TYPOGRAPHY } from '../constants/theme';
import { BottomDock } from '../components/BottomDock';
import { useSwipeStore } from '../hooks/useSwipeStore';

type RootStackParamList = {
  Intro: undefined;
  Swipe: undefined;
  Results: undefined;
};

type IntroScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Intro'>;

interface IntroScreenProps {
  navigation: IntroScreenNavigationProp;
}

/**
 * Dark Mode Intro screen featuring the "Build Your Taste Profile" glass card and the bottom dock.
 */
export const IntroScreen: React.FC<IntroScreenProps> = ({ navigation }) => {
  const { swipes } = useSwipeStore();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleTabPress = (tab: 'Start' | 'FAQ' | 'TasteProfile') => {
    if (tab === 'TasteProfile') {
      if (swipes.length >= 30) {
        navigation.navigate('Results');
      } else {
        navigation.navigate('Swipe');
      }
    } else if (tab === 'FAQ') {
      Alert.alert(
        'About CalorAI',
        'Swipe right on foods you love, and left on foods you don\'t. We\'ll analyze your choices to generate your personalized Taste DNA profile!',
        [{ text: 'Got it' }]
      );
    }
  };

  const animatedStyle = {
    opacity: fadeAnim,
    transform: [{ translateY: slideAnim }],
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.content, animatedStyle]}>
        
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backCircle}
          onPress={() => Alert.alert('Exit', 'Do you want to exit the planner?', [{ text: 'Cancel' }, { text: 'Exit' }])}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={20} color={COLORS.white} />
        </TouchableOpacity>

        {/* Left-Aligned Headline */}
        <View style={styles.titleContainer}>
          <Text style={styles.headline}>Design Your Food Plan</Text>
        </View>

        {/* Center Glass Card */}
        <View style={styles.cardContainer}>
          <View style={styles.glassCard}>
            
            {/* Centered Large Emoji */}
            <View style={styles.emojiContainer}>
              <Text style={styles.emojiText}>😋</Text>
            </View>

            {/* Title & Subtext */}
            <Text style={styles.cardTitle}>Build Your Taste Profile</Text>
            <Text style={styles.cardSubtitle}>
              Swipe right on foods you love, left on foods you don't.
            </Text>
            <Text style={styles.cardSubtitleSecondary}>
              This helps us recommend meals you'll love eating.
            </Text>

            {/* Start Swiping Button */}
            <TouchableOpacity
              style={styles.ctaButton}
              onPress={() => navigation.navigate('Swipe')}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaText}>Start Swiping</Text>
            </TouchableOpacity>

            {/* Estimate Text */}
            <Text style={styles.estimateText}>Takes about 2 minutes.</Text>

          </View>
        </View>

        {/* Bottom Dock Spacer */}
        <View style={styles.bottomSpacer} />

      </Animated.View>

      {/* Floating Bottom Nav Dock */}
      <BottomDock
        activeTab="Start"
        onTabPress={handleTabPress}
        onSearchPress={() => Alert.alert('Search', 'Food library search coming soon!')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 12 : 24,
  },
  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Platform.OS === 'ios' ? 16 : 28,
    marginBottom: 16,
  },
  titleContainer: {
    marginBottom: 24,
  },
  headline: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 100, // leaves room for the bottom dock
  },
  glassCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 32,
    padding: 24,
    alignItems: 'center',
    ...SHADOWS.soft,
  },
  emojiContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emojiText: {
    fontSize: 40,
  },
  cardTitle: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  cardSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  cardSubtitleSecondary: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 28,
  },
  ctaButton: {
    backgroundColor: COLORS.primary, // Neon Green
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 24,
    width: '85%',
    alignItems: 'center',
    ...SHADOWS.button,
  },
  ctaText: {
    color: '#080B10', // Dark text on green background
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 15,
    fontWeight: 'bold',
  },
  estimateText: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 16,
  },
  bottomSpacer: {
    height: 100,
  },
});
