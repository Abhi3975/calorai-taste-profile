import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import rawFoods from '../data/foods.json';

export interface Food {
  id: string;
  name: string;
  category: string;
  tags: string[];
  image: string;
  emoji: string;
}

export interface SwipeResult {
  foodId: string;
  liked: boolean;
}

export interface TasteProfile {
  personality: string;
  lovedCount: number;
  passedCount: number;
  lovedFoods: Food[];
  passedFoods: Food[];
}

interface SwipeStoreContextType {
  allFoods: Food[];
  swipes: SwipeResult[];
  categoryFilter: string;
  filteredDeck: Food[];
  swipe: (foodId: string, liked: boolean) => void;
  undo: () => void;
  reset: () => void;
  setCategoryFilter: (category: string) => void;
  tasteProfile: TasteProfile;
}

const SwipeStoreContext = createContext<SwipeStoreContextType | undefined>(undefined);

/**
 * Fisher-Yates shuffle algorithm to randomize the order of foods.
 * @param array - The array of items to shuffle.
 * @returns A new shuffled array.
 */
function fisherYatesShuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

/**
 * SwipeStoreProvider component that wraps the application and exposes swipe state.
 */
export const SwipeStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Shuffle the initial list of foods on store initialization
  const [allFoods, setAllFoods] = useState<Food[]>(() => fisherYatesShuffle(rawFoods as Food[]));
  const [swipes, setSwipes] = useState<SwipeResult[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  /**
   * Records a swipe action (like/pass) for a specific food.
   */
  const swipe = useCallback((foodId: string, liked: boolean) => {
    setSwipes((prev) => [...prev, { foodId, liked }]);
  }, []);

  /**
   * Reverts the most recent swipe action.
   */
  const undo = useCallback(() => {
    setSwipes((prev) => {
      if (prev.length === 0) return prev;
      return prev.slice(0, -1);
    });
  }, []);

  /**
   * Resets the entire profile state, reshuffles the foods, and resets filters.
   */
  const reset = useCallback(() => {
    setAllFoods(fisherYatesShuffle(rawFoods as Food[]));
    setSwipes([]);
    setCategoryFilter('All');
  }, []);

  // Compute the IDs of already swiped foods for fast lookup
  const swipedIdsSet = useMemo(() => new Set(swipes.map((s) => s.foodId)), [swipes]);

  // Compute the current visible deck based on what hasn't been swiped and the active category filter
  const filteredDeck = useMemo(() => {
    return allFoods.filter((food) => {
      // Exclude already swiped foods
      if (swipedIdsSet.has(food.id)) return false;
      // Filter by category
      if (categoryFilter === 'All') return true;
      return food.category.toLowerCase() === categoryFilter.toLowerCase();
    });
  }, [allFoods, swipedIdsSet, categoryFilter]);

  // Compute the Taste DNA profile results based on swiped selections
  const tasteProfile = useMemo<TasteProfile>(() => {
    const lovedIds = new Set(swipes.filter((s) => s.liked).map((s) => s.foodId));
    const passedIds = new Set(swipes.filter((s) => !s.liked).map((s) => s.foodId));

    const lovedFoods = allFoods.filter((f) => lovedIds.has(f.id));
    const passedFoods = allFoods.filter((f) => passedIds.has(f.id));

    const lovedCount = lovedFoods.length;
    const passedCount = passedFoods.length;

    // Analyze personality:
    // "The Protein King 🥩" — if >50% liked are protein
    // "The Green Machine 🥗" — if >50% liked are vegetable (Veg)
    // "The Comfort Seeker 🍝" — if >50% liked are carb/other
    // "The Explorer 🌍" — otherwise
    let personality = 'The Explorer 🌍';
    if (lovedCount > 0) {
      const proteinLiked = lovedFoods.filter((f) => f.category === 'Protein').length;
      const vegLiked = lovedFoods.filter((f) => f.category === 'Veg').length;
      const carbOtherLiked = lovedFoods.filter((f) => f.category === 'Carb' || f.category === 'Other').length;

      const halfLoved = lovedCount / 2;

      if (proteinLiked > halfLoved) {
        personality = 'The Protein King 🥩';
      } else if (vegLiked > halfLoved) {
        personality = 'The Green Machine 🥗';
      } else if (carbOtherLiked > halfLoved) {
        personality = 'The Comfort Seeker 🍝';
      }
    }

    return {
      personality,
      lovedCount,
      passedCount,
      lovedFoods,
      passedFoods,
    };
  }, [allFoods, swipes]);

  return React.createElement(
    SwipeStoreContext.Provider,
    {
      value: {
        allFoods,
        swipes,
        categoryFilter,
        filteredDeck,
        swipe,
        undo,
        reset,
        setCategoryFilter,
        tasteProfile,
      },
    },
    children
  );
};

/**
 * Custom hook to consume the SwipeStore context.
 * Throws an error if used outside a SwipeStoreProvider.
 */
export function useSwipeStore() {
  const context = useContext(SwipeStoreContext);
  if (!context) {
    throw new Error('useSwipeStore must be used within a SwipeStoreProvider');
  }
  return context;
}
