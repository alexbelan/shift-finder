import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StoreProvider } from './app/store/RootStore';
import { ShiftListScreen } from './features/shift-list/ShiftListScreen';
import { ShiftDetailsScreen } from './features/shift-details/ShiftDetailsScreen';

const Stack = createNativeStackNavigator();

function AppInner(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={ShiftListScreen} options={{ title: 'Смены' }} />
        <Stack.Screen name="Details" component={ShiftDetailsScreen} options={{ title: 'Детали' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function App(): React.JSX.Element {
  return (
    <StoreProvider>
      <AppInner />
    </StoreProvider>
  );
}

export default App;
