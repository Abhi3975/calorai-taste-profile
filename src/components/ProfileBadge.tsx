import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { COLORS, SHADOWS, TYPOGRAPHY } from '../constants/theme';

interface ProfileBadgeProps {
  personality: string;
}

/**
 * Renders the analyzed personality profile badge as a premium card.
 */
export const ProfileBadge: React.FC<ProfileBadgeProps> = ({ personality }) => {
  const getProfileDetails = (profile: string) => {
    if (profile.includes('Protein')) {
      return {
        label: 'PROTEIN ADVOCATE',
        description: 'You prioritize high-protein, nutrient-dense options. Great for muscle building, high-satiety, and active lifestyles.',
        color: '#D84B20', // Warm protein color
      };
    }
    if (profile.includes('Green')) {
      return {
        label: 'PLANT POWERED',
        description: 'You focus on fresh veggies and fiber-rich greens. Perfect for cellular health, energy, and micronutrient density.',
        color: '#2E6B2C', // Deep green veggie color
      };
    }
    if (profile.includes('Comfort')) {
      return {
        label: 'CARBOHYDRATE CONNOISSEUR',
        description: 'You love comforting, energy-rich carbs and satisfying treats. Ideal for endurance, recovery, and culinary comfort.',
        color: '#A97C37', // Warm grain/carb color
      };
    }
    return {
      label: 'CUIINARY VOYAGER',
      description: 'You have a highly diverse, balanced palate. You enjoy exploring all food groups without restriction.',
      color: COLORS.primary,
    };
  };

  const details = getProfileDetails(personality);

  return (
    <View style={styles.card}>
      <Text style={[styles.badgeLabel, { color: details.color }]}>{details.label}</Text>
      <Text style={styles.personalityTitle}>{personality}</Text>
      <Text style={styles.description}>{details.description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 24,
    padding: 24,
    marginVertical: 16,
    ...SHADOWS.soft,
  },
  badgeLabel: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  personalityTitle: {
    fontFamily: TYPOGRAPHY.headlineSerif,
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  description: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
});
