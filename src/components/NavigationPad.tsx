import React, { useCallback, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NavigationPadProps {
  onUp: () => void;
  onDown: () => void;
  onLeft: () => void;
  onRight: () => void;
  onOk: () => void;
}

const PAD_SIZE = 200;
const CENTER_SIZE = 72;
const ARROW_SIZE = 56;

function PadButton({
  label,
  onPress,
  style,
  textStyle,
}: {
  label: string;
  onPress: () => void;
  style?: object;
  textStyle?: object;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = useCallback(() => {
    Animated.spring(scale, { toValue: 0.85, useNativeDriver: true, speed: 60, bounciness: 2 }).start();
  }, [scale]);

  const pressOut = useCallback(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 60, bounciness: 2 }).start();
  }, [scale]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        activeOpacity={0.75}
        style={[styles.padBtn, style]}
      >
        <Text style={[styles.padBtnText, textStyle]}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Pavé directionnel en forme de croix/diamant
export function NavigationPad({ onUp, onDown, onLeft, onRight, onOk }: NavigationPadProps) {
  return (
    <View style={styles.container}>
      {/* Anneau exterieur de la croix */}
      <View style={styles.ring}>
        {/* Haut */}
        <View style={styles.topSlot}>
          <PadButton label="▲" onPress={onUp} style={styles.arrowBtn} textStyle={styles.arrowText} />
        </View>

        {/* Ligne milieu: gauche + centre + droite */}
        <View style={styles.middleRow}>
          <PadButton label="◀" onPress={onLeft} style={styles.arrowBtn} textStyle={styles.arrowText} />

          {/* Bouton central OK */}
          <TouchableOpacity onPress={onOk} activeOpacity={0.7} style={styles.centerBtn}>
            <Text style={styles.centerText}>OK</Text>
          </TouchableOpacity>

          <PadButton label="▶" onPress={onRight} style={styles.arrowBtn} textStyle={styles.arrowText} />
        </View>

        {/* Bas */}
        <View style={styles.bottomSlot}>
          <PadButton label="▼" onPress={onDown} style={styles.arrowBtn} textStyle={styles.arrowText} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: PAD_SIZE,
    height: PAD_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  ring: {
    width: PAD_SIZE,
    height: PAD_SIZE,
    borderRadius: PAD_SIZE / 2,
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#2A2A2A',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  topSlot: {
    position: 'absolute',
    top: 10,
    alignItems: 'center',
  },
  bottomSlot: {
    position: 'absolute',
    bottom: 10,
    alignItems: 'center',
  },
  middleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: PAD_SIZE - 20,
  },
  arrowBtn: {
    width: ARROW_SIZE,
    height: ARROW_SIZE,
    borderRadius: 8,
    backgroundColor: '#222222',
    borderWidth: 1,
    borderColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '500',
  },
  centerBtn: {
    width: CENTER_SIZE,
    height: CENTER_SIZE,
    borderRadius: CENTER_SIZE / 2,
    backgroundColor: '#2A2A2A',
    borderWidth: 2,
    borderColor: '#3A3A3A',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  centerText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  padBtn: {},
  padBtnText: {},
});
