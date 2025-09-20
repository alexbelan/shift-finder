import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@typings/navigation';
import { StoreProvider } from '@/store/RootStore';
import { ShiftListScreen } from '@/screens/ShiftListScreen';
import { ShiftDetailsScreen } from '@/screens/ShiftDetailsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppInner(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={ShiftListScreen}
          options={{ title: 'Смены' }}
        />
        <Stack.Screen
          name="Details"
          component={ShiftDetailsScreen}
          options={{ title: 'Детали' }}
        />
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
