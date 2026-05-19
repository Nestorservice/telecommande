import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { findBrandById } from '../data/brands';
import { useDevice } from '../hooks/useDevice';
import { useIR } from '../hooks/useIR';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Settings'>;
};

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export function SettingsScreen({ navigation }: Props) {
  const { deviceType, selectedBrand, tvCodes, decoderCodes } = useDevice();
  const { status, hasIR, transmit } = useIR();

  const brand = findBrandById(selectedBrand);
  const isTestSending = status === 'sending';

  const handleTestIR = async () => {
    const powerCode =
      deviceType === 'tv'
        ? tvCodes?.power
        : decoderCodes?.power;
    if (powerCode) {
      await transmit(powerCode);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />

      {/* En-tete */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>◀  Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Parametres</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Section: Appareil actif */}
        <Text style={styles.sectionTitle}>Appareil actif</Text>
        <View style={styles.card}>
          <SettingRow
            label="Type"
            value={deviceType === 'tv' ? 'Television' : 'Decodeur Canal+'}
          />
          <View style={styles.separator} />
          <SettingRow
            label="Marque"
            value={brand?.name ?? 'Non defini'}
          />
          <View style={styles.separator} />
          <SettingRow
            label="Pays"
            value={brand?.country ?? '-'}
          />
        </View>

        {/* Section: Materiels IR */}
        <Text style={styles.sectionTitle}>Materiel IR</Text>
        <View style={styles.card}>
          <SettingRow
            label="Emetteur IR"
            value={hasIR === null ? 'Verification...' : hasIR ? 'Disponible' : 'Non detecte'}
          />
          {hasIR && (
            <>
              <View style={styles.separator} />
              <TouchableOpacity
                style={[styles.testBtn, isTestSending && styles.testBtnDisabled]}
                onPress={handleTestIR}
                disabled={isTestSending}
                activeOpacity={0.75}
              >
                {isTestSending ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Text style={styles.testBtnText}>Tester le signal IR (Power)</Text>
                )}
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Section: A propos */}
        <Text style={styles.sectionTitle}>A propos</Text>
        <View style={styles.card}>
          <SettingRow label="Application"    value="Universal Remote" />
          <View style={styles.separator} />
          <SettingRow label="Version"        value="1.0.0" />
          <View style={styles.separator} />
          <SettingRow label="Plateforme"     value="Android (IR blaster)" />
          <View style={styles.separator} />
          <SettingRow label="Cours"          value="ICT202 - L2 S2" />
          <View style={styles.separator} />
          <SettingRow label="Protocoles IR"  value="NEC / Samsung / SIRC-12" />
        </View>

      </ScrollView>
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
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    color: '#888888',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginTop: 24,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  rowLabel: {
    color: '#AAAAAA',
    fontSize: 14,
  },
  rowValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    maxWidth: '55%',
    textAlign: 'right',
  },
  separator: {
    height: 1,
    backgroundColor: '#2A2A2A',
    marginHorizontal: 16,
  },
  testBtn: {
    margin: 12,
    backgroundColor: '#C0392B',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  testBtnDisabled: {
    backgroundColor: '#7B241C',
  },
  testBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
