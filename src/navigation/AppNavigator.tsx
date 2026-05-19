import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { BrandSelectorScreen } from '../screens/BrandSelectorScreen';
import { RemoteScreen } from '../screens/RemoteScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

// Definition des routes de l'application
export type RootStackParamList = {
  Remote: undefined;
  BrandSelector: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Remote"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0D0D0D' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Remote"        component={RemoteScreen} />
        <Stack.Screen name="BrandSelector" component={BrandSelectorScreen} />
        <Stack.Screen name="Settings"      component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
