import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandSelector } from '../components/BrandSelector';
import { DeviceTypeSelector } from '../components/DeviceTypeSelector';
import { NavigationPad } from '../components/NavigationPad';
import { NumberPad } from '../components/NumberPad';
import { RemoteButton } from '../components/RemoteButton';
import { DECODER_BRANDS, TV_BRANDS } from '../data/brands';
import { IRCode } from '../data/irCodes';
import { useDevice } from '../hooks/useDevice';
import { IRStatus, useIR } from '../hooks/useIR';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Remote'>;
};

function IRStatusBar({ status }: { status: IRStatus }) {
  const config: Record<IRStatus, { text: string; color: string }> = {
    idle:        { text: '',                    color: 'transparent' },
    sending:     { text: 'Envoi en cours...',   color: '#E67E22' },
    sent:        { text: 'Signal envoye',       color: '#27AE60' },
    error:       { text: 'Echec de l\'envoi',   color: '#C0392B' },
    no_hardware: { text: 'Aucun emetteur IR',   color: '#888888' },
  };
  const { text, color } = config[status];
  if (!text) return null;
  return (
    <View style={[styles.statusBar, { backgroundColor: color }]}>
      <Text style={styles.statusText}>{text}</Text>
    </View>
  );
}

function NoHardwareWarning() {
  const compatible = [
    'Samsung Galaxy S23 / S24',
    'Xiaomi Mi 9 / 11 / 12 / 13',
    'Redmi Note 9 / 10 / 11 / 12',
    'Poco X3 / X4 / X5',
    'Huawei P30 / P40 / Mate 20 / 30',
    'OnePlus 7 Pro / 8 / 9',
    'LG G5 / V20 / V30 / V40',
    'HTC One M8 / M9',
    'Sharp Aquos R5G',
  ];
  return (
    <View style={styles.warningContainer}>
      <Text style={styles.warningTitle}>Emetteur IR non detecte</Text>
      <Text style={styles.warningSubtitle}>
        Cet appareil ne dispose pas d'emetteur infrarouge.
        L'application requiert un blaster IR integre.
      </Text>
      <Text style={styles.compatibleTitle}>Appareils Android compatibles :</Text>
      {compatible.map(device => (
        <Text key={device} style={styles.compatibleItem}>- {device}</Text>
      ))}
    </View>
  );
}

export function RemoteScreen({ navigation }: Props) {
  const { status, hasIR, transmit } = useIR();
  const {
    deviceType, selectedBrand, tvCodes, decoderCodes,
    setDeviceType, isLoading,
  } = useDevice();

  const send = useCallback(
    (getCode: () => IRCode | undefined) => {
      const code = getCode();
      if (code) transmit(code);
    },
    [transmit],
  );

  const openBrandSelector = useCallback(() => {
    navigation.navigate('BrandSelector');
  }, [navigation]);

  const openSettings = useCallback(() => {
    navigation.navigate('Settings');
  }, [navigation]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#C0392B" />
      </View>
    );
  }

  const brands = deviceType === 'tv' ? TV_BRANDS : DECODER_BRANDS;

  const renderTVLayout = () => {
    if (!tvCodes) return null;
    const numKeys: Array<keyof typeof tvCodes> = [
      'num0','num1','num2','num3','num4','num5','num6','num7','num8','num9',
    ];
    return (
      <>
        {/* Rangee 1: Power, Mute, Source */}
        <View style={styles.row}>
          <RemoteButton label="POWER" onPress={() => send(() => tvCodes.power)} size="lg" variant="danger" />
          <RemoteButton label="MUTE"  onPress={() => send(() => tvCodes.mute)}  size="md" variant="primary" />
          <RemoteButton label="SOURCE" onPress={() => send(() => tvCodes.input)} size="md" variant="primary" />
        </View>

        {/* Rangee 2: D-pad directionnel */}
        <NavigationPad
          onUp={()    => send(() => tvCodes.up)}
          onDown={()  => send(() => tvCodes.down)}
          onLeft={()  => send(() => tvCodes.left)}
          onRight={() => send(() => tvCodes.right)}
          onOk={()    => send(() => tvCodes.ok)}
        />

        {/* Rangee 3: Volume et chaines */}
        <View style={styles.row}>
          <RemoteButton label="VOL +" onPress={() => send(() => tvCodes.volumeUp)}   size="md" variant="primary" />
          <RemoteButton label="VOL -" onPress={() => send(() => tvCodes.volumeDown)} size="md" variant="primary" />
          <RemoteButton label="CH +"  onPress={() => send(() => tvCodes.channelUp)}  size="md" variant="primary" />
          <RemoteButton label="CH -"  onPress={() => send(() => tvCodes.channelDown)} size="md" variant="primary" />
        </View>

        {/* Rangee 4: Menu, Retour, Accueil */}
        <View style={styles.row}>
          <RemoteButton label="MENU" onPress={() => send(() => tvCodes.menu)} size="md" variant="secondary" />
          <RemoteButton label="BACK" onPress={() => send(() => tvCodes.back)} size="md" variant="secondary" />
          <RemoteButton label="HOME" onPress={() => send(() => tvCodes.home)} size="md" variant="secondary" />
        </View>

        {/* Rangee 5: Pavé numérique */}
        <NumberPad
          onPress={digit => send(() => tvCodes[`num${digit}` as keyof typeof tvCodes] as IRCode)}
        />
      </>
    );
  };

  const renderDecoderLayout = () => {
    if (!decoderCodes) return null;
    return (
      <>
        {/* Rangee 1: Power, Accueil, Guide */}
        <View style={styles.row}>
          <RemoteButton label="POWER" onPress={() => send(() => decoderCodes.power)} size="lg" variant="danger" />
          <RemoteButton label="HOME"  onPress={() => send(() => decoderCodes.home)}  size="md" variant="primary" />
          <RemoteButton label="GUIDE" onPress={() => send(() => decoderCodes.guide)} size="md" variant="primary" />
        </View>

        {/* Rangee 2: D-pad directionnel */}
        <NavigationPad
          onUp={()    => send(() => decoderCodes.up)}
          onDown={()  => send(() => decoderCodes.down)}
          onLeft={()  => send(() => decoderCodes.left)}
          onRight={() => send(() => decoderCodes.right)}
          onOk={()    => send(() => decoderCodes.ok)}
        />

        {/* Rangee 3: Retour, Menu, Enregistrement */}
        <View style={styles.row}>
          <RemoteButton label="BACK"   onPress={() => send(() => decoderCodes.back)}   size="md" variant="secondary" />
          <RemoteButton label="MENU"   onPress={() => send(() => decoderCodes.menu)}   size="md" variant="secondary" />
          <RemoteButton label="REC"    onPress={() => send(() => decoderCodes.record)} size="md" variant="danger" />
        </View>

        {/* Rangee 4: Lecture / Retour rapide / FF / Stop */}
        <View style={styles.row}>
          <RemoteButton label="|◀◀"   onPress={() => send(() => decoderCodes.rewind)}      size="md" variant="primary" />
          <RemoteButton label="▶ | |" onPress={() => send(() => decoderCodes.playPause)}   size="md" variant="primary" />
          <RemoteButton label="▶▶|"  onPress={() => send(() => decoderCodes.fastForward)} size="md" variant="primary" />
          <RemoteButton label="[ ]"   onPress={() => send(() => decoderCodes.stop)}        size="md" variant="primary" />
        </View>

        {/* Rangee 5: Pavé numérique */}
        <NumberPad
          onPress={digit =>
            send(() => decoderCodes[`num${digit}` as keyof typeof decoderCodes] as IRCode)
          }
        />
      </>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* En-tete */}
        <View style={styles.header}>
          <Text style={styles.title}>Universal Remote</Text>
          <RemoteButton
            label="Config"
            onPress={openSettings}
            size="sm"
            variant="ghost"
          />
        </View>

        {/* Selecteur type d'appareil */}
        <DeviceTypeSelector
          value={deviceType}
          onChange={type => setDeviceType(type)}
        />

        <View style={styles.spacing} />

        {/* Selecteur de marque */}
        <BrandSelector
          selectedBrand={selectedBrand}
          brands={brands}
          onOpenSelector={openBrandSelector}
        />

        <View style={styles.spacing} />

        {/* Avertissement si pas de blaster IR */}
        {hasIR === false && <NoHardwareWarning />}

        {/* Telecommande TV */}
        {deviceType === 'tv' && renderTVLayout()}

        {/* Telecommande decodeur */}
        {deviceType === 'decoder' && renderDecoderLayout()}

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Barre de statut IR */}
      <IRStatusBar status={status} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  spacing: {
    height: 12,
  },
  bottomSpacing: {
    height: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  statusBar: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  warningContainer: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#C0392B',
  },
  warningTitle: {
    color: '#C0392B',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  warningSubtitle: {
    color: '#AAAAAA',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 12,
  },
  compatibleTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  compatibleItem: {
    color: '#888888',
    fontSize: 12,
    lineHeight: 20,
  },
});
