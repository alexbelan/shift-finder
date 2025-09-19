import React from 'react';
import { Text, View, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { observer } from 'mobx-react-lite';
import { StoreProvider, useRootStore } from './app/store/RootStore';

const Stack = createNativeStackNavigator();

const HomeScreen = observer(({ navigation }: any) => {
  const { ui } = useRootStore();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <Text>Home</Text>
      <Text>isLoading: {ui.isLoading ? 'true' : 'false'}</Text>
      <Button title="Toggle Loading" onPress={() => ui.setLoading(!ui.isLoading)} />
      <Button title="Go to Details" onPress={() => navigation.navigate('Details')} />
    </View>
  );
});

function DetailsScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Details</Text>
    </View>
  );
}

function AppInner(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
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
