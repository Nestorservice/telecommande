import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Brand, DECODER_BRANDS, TV_BRANDS } from '../data/brands';
import { useDevice } from '../hooks/useDevice';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'BrandSelector'>;
};

export function BrandSelectorScreen({ navigation }: Props) {
  const { deviceType, selectedBrand, setBrand } = useDevice();
  const [query, setQuery] = useState('');

  const allBrands = deviceType === 'tv' ? TV_BRANDS : DECODER_BRANDS;
  const filtered = allBrands.filter(b =>
    b.name.toLowerCase().includes(query.toLowerCase()),
  );

  const handleSelect = (brand: Brand) => {
    setBrand(brand.id);
    navigation.goBack();
  };

  const renderItem = ({ item }: { item: Brand }) => {
    const isSelected = item.id === selectedBrand;
    return (
      <TouchableOpacity
        style={[styles.item, isSelected && styles.itemSelected]}
        onPress={() => handleSelect(item)}
        activeOpacity={0.7}
      >
        <View style={styles.itemContent}>
          <Text style={[styles.itemName, isSelected && styles.itemNameSelected]}>
            {item.name}
          </Text>
          <Text style={styles.itemCountry}>{item.country}</Text>
        </View>
        {isSelected && <Text style={styles.checkMark}>✓</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />

      {/* En-tete */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>◀  Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>
          {deviceType === 'tv' ? 'Marque TV' : 'Decodeur'}
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* Recherche */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une marque..."
          placeholderTextColor="#555555"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
        />
      </View>

      {/* Liste des marques */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune marque trouvee</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    flex: 1,
  },
  backText: {
    color: '#C0392B',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
    flex: 2,
  },
  placeholder: {
    flex: 1,
  },
  searchContainer: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  itemSelected: {
    borderColor: '#C0392B',
    backgroundColor: '#1F0B0A',
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  itemNameSelected: {
    color: '#E74C3C',
  },
  itemCountry: {
    color: '#666666',
    fontSize: 12,
  },
  checkMark: {
    color: '#C0392B',
    fontSize: 18,
    fontWeight: '700',
  },
  separator: {
    height: 8,
  },
  emptyText: {
    color: '#555555',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 32,
  },
});
