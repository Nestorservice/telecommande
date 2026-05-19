import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Brand } from '../data/brands';

interface BrandSelectorProps {
  selectedBrand: string;
  brands: Brand[];
  onOpenSelector: () => void;
}

// Affiche la marque actuellement sélectionnée et ouvre le sélecteur complet
export function BrandSelector({ selectedBrand, brands, onOpenSelector }: BrandSelectorProps) {
  const brand = brands.find(b => b.id === selectedBrand);
  const displayName = brand?.name ?? 'Selectionnez une marque';

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onOpenSelector}
      activeOpacity={0.75}
    >
      <View style={styles.content}>
        <Text style={styles.label}>Marque</Text>
        <Text style={styles.value}>{displayName}</Text>
      </View>
      <View style={styles.chevron}>
        <Text style={styles.chevronText}>▶</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  content: {
    flex: 1,
  },
  label: {
    color: '#888888',
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  chevron: {
    marginLeft: 8,
  },
  chevronText: {
    color: '#555555',
    fontSize: 12,
  },
});
