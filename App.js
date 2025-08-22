import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/AppNavigator';
import { LogBox } from 'react-native';

LogBox.ignoreLogs(['Setting a timer', 'Non-serializable values were found in the navigation state']);

export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
