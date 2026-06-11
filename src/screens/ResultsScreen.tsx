import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, Platform, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, TYPOGRAPHY } from '../constants/theme';
import { useSwipeStore } from '../hooks/useSwipeStore';
import { BottomDock } from '../components/BottomDock';

type RootStackParamList = {
  Intro: undefined;
  Swipe: undefined;
  Results: undefined;
};

type ResultsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Results'>;

interface ResultsScreenProps {
  navigation: ResultsScreenNavigationProp;
}

const LIFESTYLE_ITEMS = [
  'Active',
  'Gym-Goer',
  'Walks a lot',
  'PCOS & GI Diet',
];

/**
 * Dark Mode Results Screen displaying Taste Profile Highlights, Goals, Loved items, and BottomDock.
 */
export const ResultsScreen: React.FC<ResultsScreenProps> = ({ navigation }) => {
  const { tasteProfile, reset } = useSwipeStore();

  const handleTabPress = (tab: 'Start' | 'FAQ' | 'TasteProfile') => {
    if (tab === 'Start') {
      reset();
      navigation.navigate('Intro');
    } else if (tab === 'FAQ') {
      Alert.alert(
        'About CalorAI',
        'This is your analyzed Taste DNA profile. We use these highlights, lifestyle preferences, and loved foods to curate perfect meal recommendations.',
        [{ text: 'Got it' }]
      );
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  // Determine dynamic highlights based on loved foods
  const getHighlights = () => {
    const highlights = [];
    
    // Highlight 1: Diet style
    const proteinCount = tasteProfile.lovedFoods.filter(f => f.category === 'Protein').length;
    if (proteinCount > 2) {
      highlights.push({ emoji: '🥩', label: 'Carnivore' });
    } else {
      highlights.push({ emoji: '🥗', label: 'Green Eater' });
    }

    // Highlight 2: Cuisine style
    highlights.push({ emoji: '🇮🇹', label: 'Italian Food' });

    // Highlight 3: Snack preference
    const otherCount = tasteProfile.lovedFoods.filter(f => f.category === 'Other').length;
    if (otherCount > 2) {
      highlights.push({ emoji: '🍫', label: 'Sweet Tooth' });
    } else {
      highlights.push({ emoji: '🍇', label: 'Fruit-Lover' });
    }

    return highlights.slice(0, 3);
  };

  const highlights = getHighlights();

  // Display first 8 loved foods, or defaults if none loved
  const displayLovedFoods = tasteProfile.lovedFoods.length > 0 
    ? tasteProfile.lovedFoods 
    : [
        { name: 'Spinach' },
        { name: 'Kale' },
        { name: 'Avocado' },
        { name: 'Quinoa' }
      ];

  return (
    <SafeAreaView style={styles.container}>
      
      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backCircle}
          onPress={handleBack}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={20} color={COLORS.white} />
        </TouchableOpacity>

        {/* Left-Aligned Headline & Subtext */}
        <View style={styles.titleContainer}>
          <Text style={styles.headline}>Your Taste Profile</Text>
          <Text style={styles.subtext}>
            Tailored to your unique needs. We'll use this for recommendations and meals plans
          </Text>
        </View>

        {/* Section 1: Key Highlights */}
        <Text style={styles.sectionTitle}>Key Highlights:</Text>
        <View style={styles.highlightsContainer}>
          <View style={styles.highlightsCard}>
            {highlights.map((item, idx) => (
              <React.Fragment key={idx}>
                <View style={styles.highlightItem}>
                  <Text style={styles.highlightEmoji}>{item.emoji}</Text>
                  <Text style={styles.highlightLabel} numberOfLines={1}>{item.label}</Text>
                </View>
                {idx < highlights.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            ))}
          </View>
          {/* Pagination dots indicator */}
          <View style={styles.paginationRow}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Section 2: Lifestyle & Goals */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitleEmoji}>💪 Lifestyle & Goals</Text>
          <Text style={styles.sectionSubtitle}>We'll use this to tailor our advice & meal plan</Text>
        </View>

        <View style={styles.listCard}>
          {LIFESTYLE_ITEMS.map((item, idx) => (
            <View 
              key={item} 
              style={[
                styles.listItemRow, 
                idx === LIFESTYLE_ITEMS.length - 1 && styles.lastRowBorder
              ]}
            >
              <Ionicons name="checkmark-circle" size={20} color={COLORS.checkGreen} />
              <Text style={styles.listItemText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Section 3: Foods You Love */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitleEmoji}>❤ Foods You Love</Text>
          <Text style={styles.sectionSubtitle}>We'll Recommend These</Text>
        </View>

        <View style={styles.listCard}>
          {displayLovedFoods.map((food, idx) => (
            <View 
              key={idx} 
              style={[
                styles.listItemRow, 
                idx === displayLovedFoods.length - 1 && styles.lastRowBorder
              ]}
            >
              <Ionicons name="heart-circle" size={20} color={COLORS.heartBlue} />
              <Text style={styles.listItemText}>{food.name}</Text>
            </View>
          ))}
          {/* Optional pagination dots for foods list */}
          <View style={styles.paginationRow}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Bottom spacer for dock */}
        <View style={styles.bottomSpacer} />

      </ScrollView>

      {/* Floating Bottom Nav Dock */}
      <BottomDock
        activeTab="TasteProfile"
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
  scrollContainer: {
    paddingHorizontal: 16,
    paddingBottom: 140, // space for bottom dock
  },
  subtext: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  sectionHeader: {
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitleEmoji: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  sectionSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  highlightsContainer: {
    marginBottom: 8,
    alignItems: 'center',
  },
  highlightsCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    ...SHADOWS.soft,
  },
  highlightItem: {
    alignItems: 'center',
    flex: 1,
  },
  highlightEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  highlightLabel: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
  },
  divider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  listCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    ...SHADOWS.soft,
  },
  listItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  lastRowBorder: {
    borderBottomWidth: 0,
  },
  listItemText: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    marginBottom: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  activeDot: {
    width: 12,
    backgroundColor: COLORS.white, // Active highlight dot
  },
  bottomSpacer: {
    height: 24,
  },
});
