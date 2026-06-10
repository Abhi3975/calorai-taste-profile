import { Platform } from 'react-native';

export const COLORS = {
  background: '#080B10', // Deep dark blue-black
  white: '#FFFFFF',
  surface: '#15181F', // Solid dark surface to prevent card stacking overlaps
  border: 'rgba(255, 255, 255, 0.09)', // Very thin white border for glass effect
  primary: '#2AD178', // Neon mint green accent (CTA, checkmarks, like)
  textPrimary: '#FFFFFF', // Clean white
  textSecondary: '#9EAEB8', // Muted steel gray
  
  // Floating bottom dock details
  dockBackground: 'rgba(28, 30, 36, 0.85)',
  
  // Custom 4-button color system
  btnPass: '#FF3B30', // Vibrant Red
  btnInfo: '#48484A', // Neutral dark gray
  btnSuper: '#5E84FF', // Electric blue/purple
  btnLike: '#2AD178', // Neon Green
  
  // Overlay tints (reduced opacity for dark mode)
  likeTint: 'rgba(42, 209, 120, 0.05)',
  likeBorder: '#2AD178',
  passTint: 'rgba(255, 59, 48, 0.05)',
  passBorder: '#FF3B30',
  superTint: 'rgba(94, 132, 255, 0.05)',
  superBorder: '#5E84FF',
  
  // Icons in Lists
  checkGreen: '#2AD178',
  heartBlue: '#35A0FC', // Electric Blue heart icon
};

export const SHADOWS = {
  soft: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
    },
    android: {
      elevation: 4,
    },
    default: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
    }
  }),
  button: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.15,
      shadowRadius: 10,
    },
    android: {
      elevation: 5,
    },
    default: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.15,
      shadowRadius: 10,
    }
  })
};

export const TYPOGRAPHY = {
  headlineSerif: 'PlayfairDisplay_700Bold',
  fontFamilySans: Platform.OS === 'ios' ? 'System' : 'sans-serif',
};
