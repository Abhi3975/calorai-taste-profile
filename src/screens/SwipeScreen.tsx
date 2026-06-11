import React, { useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, Platform } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS } from '../constants/theme';
import { useSwipeStore } from '../hooks/useSwipeStore';
import { ProgressBar } from '../components/ProgressBar';
import { FoodCard } from '../components/FoodCard';
import { ActionButtons } from '../components/ActionButtons';

type RootStackParamList = {
  Intro: undefined;
  Swipe: undefined;
  Results: undefined;
};

type SwipeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Swipe'>;

interface SwipeScreenProps {
  navigation: SwipeScreenNavigationProp;
}

/**
 * Immersive Dark Mode Swiper Screen containing the card stack and 4 action buttons.
 */
export const SwipeScreen: React.FC<SwipeScreenProps> = ({ navigation }) => {
  const {
    swipes,
    filteredDeck,
    swipe,
  } = useSwipeStore();

  const totalSwiped = swipes.length;
  const progress = totalSwiped / 30;

  // Navigate to results screen automatically when the user has swiped all 30 items
  useEffect(() => {
    if (totalSwiped >= 30) {
      navigation.navigate('Results');
    }
  }, [totalSwiped, navigation]);

  const handleManualSwipe = (liked: boolean) => {
    if (filteredDeck.length > 0) {
      const topFood = filteredDeck[0];
      swipe(topFood.id, liked);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Thin Progress Bar */}
      <View style={styles.progressContainer}>
        <ProgressBar progress={progress} />
      </View>

      {/* Card Deck Section */}
      <View style={styles.deckSection}>
        <View style={styles.cardContainer}>
          {filteredDeck.length > 0 ? (
            <>
              {/* Stacking depth card */}
              {filteredDeck.length > 1 && (
                <FoodCard
                  food={filteredDeck[1]}
                  isTop={false}
                  onSwipeLeft={() => {}}
                  onSwipeRight={() => {}}
                />
              )}
              {/* Active top card */}
              <FoodCard
                food={filteredDeck[0]}
                isTop={true}
                onSwipeLeft={() => swipe(filteredDeck[0].id, false)}
                onSwipeRight={() => swipe(filteredDeck[0].id, true)}
              />
            </>
          ) : (
            <View style={styles.emptyContainer}>
              {/* If deck gets filtered or runs out of cards early, we just show a loader or auto-advance */}
              <View style={styles.emptyIndicator} />
            </View>
          )}
        </View>
      </View>

      {/* Bottom Action Buttons */}
      <View style={styles.bottomSection}>
        <ActionButtons
          onPass={() => handleManualSwipe(false)}
          onHelp={() => handleManualSwipe(false)} // Treats "Not Sure" as pass/skip
          onSuperLike={() => handleManualSwipe(true)} // Treats "Super Like" as like
          onLike={() => handleManualSwipe(true)}
          disabled={filteredDeck.length === 0}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  progressContainer: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 12 : 24,
    paddingBottom: 8,
  },
  deckSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 32,
    justifyContent: 'center',
  },
  cardContainer: {
    height: '80%',
    width: '100%',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderTopColor: COLORS.primary,
  },
  bottomSection: {
    paddingBottom: Platform.OS === 'ios' ? 24 : 32,
  },
});
