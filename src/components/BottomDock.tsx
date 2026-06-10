import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SHADOWS, TYPOGRAPHY } from '../constants/theme';

export type TabName = 'Start' | 'FAQ' | 'TasteProfile';

interface BottomDockProps {
  activeTab: TabName;
  onTabPress: (tab: TabName) => void;
  onSearchPress?: () => void;
}

/**
 * Premium floating bottom navigation dock.
 * Consists of a 3-tab capsule on the left and a circular search button on the right.
 */
export const BottomDock: React.FC<BottomDockProps> = ({ activeTab, onTabPress, onSearchPress }) => {
  return (
    <View style={styles.container}>
      {/* Left Capsule: Start, FAQ, Taste Profile tabs */}
      <View style={styles.mainDock}>
        
        {/* Tab 1: Start (Home) */}
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Start' && styles.activeTabHighlight]}
          onPress={() => onTabPress('Start')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="home-sharp"
            size={20}
            color={activeTab === 'Start' ? COLORS.primary : 'rgba(255, 255, 255, 0.6)'}
          />
          <Text style={[styles.tabText, activeTab === 'Start' && styles.activeTabText]}>
            Start
          </Text>
        </TouchableOpacity>

        {/* Tab 2: FAQ */}
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'FAQ' && styles.activeTabHighlight]}
          onPress={() => onTabPress('FAQ')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="help"
            size={20}
            color={activeTab === 'FAQ' ? COLORS.primary : 'rgba(255, 255, 255, 0.6)'}
          />
          <Text style={[styles.tabText, activeTab === 'FAQ' && styles.activeTabText]}>
            FAQ
          </Text>
        </TouchableOpacity>

        {/* Tab 3: Taste Profile */}
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'TasteProfile' && styles.activeTabHighlight]}
          onPress={() => onTabPress('TasteProfile')}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name="carrot"
            size={20}
            color={activeTab === 'TasteProfile' ? COLORS.primary : 'rgba(255, 255, 255, 0.6)'}
          />
          <Text style={[styles.tabText, activeTab === 'TasteProfile' && styles.activeTabText]}>
            Taste Profile
          </Text>
        </TouchableOpacity>

      </View>

      {/* Right Circle: Search Button */}
      <TouchableOpacity
        style={styles.searchCircle}
        onPress={onSearchPress}
        activeOpacity={0.7}
      >
        <Ionicons name="search" size={20} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    paddingHorizontal: 16,
    gap: 16,
    zIndex: 999,
  },
  mainDock: {
    flex: 1,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.dockBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
    ...SHADOWS.soft,
  },
  tabButton: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 24,
    minWidth: 72,
    height: 60,
  },
  activeTabHighlight: {
    backgroundColor: 'rgba(42, 209, 120, 0.1)', // Translucent green capsule
  },
  tabText: {
    fontFamily: TYPOGRAPHY.fontFamilySans,
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  searchCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.dockBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.soft,
  },
});
