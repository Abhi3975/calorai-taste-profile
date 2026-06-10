import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS, TYPOGRAPHY } from '../constants/theme';

interface ActionButtonsProps {
  onPass: () => void;
  onHelp?: () => void;
  onSuperLike?: () => void;
  onLike: () => void;
  disabled?: boolean;
}

/**
 * 4-button action bar matching the design screenshots:
 * - Dislike (Red, "Swipe Left")
 * - Not Sure (Gray, "Not Sure")
 * - Super Like (Blue, "Super Like")
 * - Like (Green, "Swipe Right")
 */
export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onPass,
  onHelp = () => {},
  onSuperLike = () => {},
  onLike,
  disabled = false,
}) => {
  return (
    <View style={styles.container}>
      
      {/* 1. Pass / Dislike */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={[styles.button, styles.passButton, disabled && styles.disabled]}
          onPress={onPass}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.label}>Swipe Left</Text>
      </View>

      {/* 2. Not Sure */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={[styles.button, styles.infoButton, disabled && styles.disabled]}
          onPress={onHelp}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Ionicons name="help" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.label}>Not Sure</Text>
      </View>

      {/* 3. Super Like */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={[styles.button, styles.superButton, disabled && styles.disabled]}
          onPress={onSuperLike}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Ionicons name="star" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.label}>Super Like</Text>
      </View>

      {/* 4. Like / Love */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={[styles.button, styles.likeButton, disabled && styles.disabled]}
          onPress={onLike}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <Ionicons name="heart" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.label}>Swipe Right</Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    width: '100%',
    marginVertical: 12,
  },
  buttonWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  button: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.button,
  },
  passButton: {
    backgroundColor: COLORS.btnPass,
  },
  infoButton: {
    backgroundColor: COLORS.btnInfo,
  },
  superButton: {
    backgroundColor: COLORS.btnSuper,
  },
  likeButton: {
    backgroundColor: COLORS.btnLike,
  },
  label: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: 6,
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
