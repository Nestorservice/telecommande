import React from 'react';
import { StyleSheet, View } from 'react-native';
import { RemoteButton } from './RemoteButton';

interface NumberPadProps {
  onPress: (digit: number) => void;
}

const DIGITS = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [0],
] as const;

// Pavé numérique 0-9
export function NumberPad({ onPress }: NumberPadProps) {
  return (
    <View style={styles.container}>
      {DIGITS.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {(row as readonly number[]).map(digit => (
            <RemoteButton
              key={digit}
              label={String(digit)}
              onPress={() => onPress(digit)}
              size="md"
              variant="secondary"
              style={styles.button}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
    gap: 10,
  },
  button: {
    marginHorizontal: 0,
  },
});
