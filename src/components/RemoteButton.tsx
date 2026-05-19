import React, { useCallback, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface RemoteButtonProps {
  label: string;
  onPress: () => void;
  size?: ButtonSize;
  variant?: ButtonVariant;
  disabled?: boolean;
  style?: ViewStyle;
}

const COLORS = {
  background: '#0D0D0D',
  card: '#1A1A1A',
  accent: '#C0392B',
  text: '#FFFFFF',
  textSecondary: '#888888',
  border: '#2A2A2A',
};

const SIZE_CONFIG: Record<ButtonSize, { width: number; height: number; fontSize: number }> = {
  sm: { width: 52, height: 44, fontSize: 11 },
  md: { width: 64, height: 52, fontSize: 13 },
  lg: { width: 80, height: 64, fontSize: 15 },
};

const VARIANT_CONFIG: Record<ButtonVariant, { bg: string; textColor: string; borderColor: string }> = {
  primary:   { bg: '#2A2A2A', textColor: '#FFFFFF', borderColor: '#3A3A3A' },
  secondary: { bg: '#1E1E1E', textColor: '#AAAAAA', borderColor: '#2A2A2A' },
  danger:    { bg: '#C0392B', textColor: '#FFFFFF', borderColor: '#A93226' },
  ghost:     { bg: 'transparent', textColor: '#888888', borderColor: 'transparent' },
};

export function RemoteButton({
  label,
  onPress,
  size = 'md',
  variant = 'primary',
  disabled = false,
  style,
}: RemoteButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scale, {
      toValue: 0.88,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  }, [scale]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  }, [scale]);

  const sizeConfig = SIZE_CONFIG[size];
  const variantConfig = VARIANT_CONFIG[variant];

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={0.8}
        style={[
          styles.button,
          {
            width: sizeConfig.width,
            height: sizeConfig.height,
            backgroundColor: variantConfig.bg,
            borderColor: variantConfig.borderColor,
            opacity: disabled ? 0.4 : 1,
          },
        ]}
      >
        <Text
          style={[
            styles.label,
            {
              fontSize: sizeConfig.fontSize,
              color: variantConfig.textColor,
            },
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.4,
    shadowRadius: 2,
  },
  label: {
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
});
