import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DeviceType } from '../hooks/useDevice';

interface DeviceTypeSelectorProps {
  value: DeviceType;
  onChange: (type: DeviceType) => void;
}

export function DeviceTypeSelector({ value, onChange }: DeviceTypeSelectorProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.tab, value === 'tv' && styles.tabActive]}
        onPress={() => onChange('tv')}
        activeOpacity={0.7}
      >
        <Text style={[styles.tabText, value === 'tv' && styles.tabTextActive]}>
          Television
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, value === 'decoder' && styles.tabActive]}
        onPress={() => onChange('decoder')}
        activeOpacity={0.7}
      >
        <Text style={[styles.tabText, value === 'decoder' && styles.tabTextActive]}>
          Canal+ Decodeur
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    padding: 4,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 7,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#C0392B',
  },
  tabText: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
});
