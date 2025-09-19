import React, { useCallback, useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { useRootStore } from '../../app/store/RootStore';
import { FlatList, RefreshControl, Text, View, Button } from 'react-native';
import { ShiftCard } from '../../entities/shift/ui/ShiftCard';

export const ShiftListScreen = observer(({ navigation }: any) => {
  const { location, shift } = useRootStore();

  const load = useCallback(async () => {
    if (!location.coords) return;
    const { latitude, longitude } = location.coords;
    await shift.fetchByLocation(latitude, longitude);
  }, [location.coords, shift]);

  useEffect(() => {
    if (!location.coords && !location.isRequesting) {
      location.requestAndFetch();
    }
  }, [location]);

  useEffect(() => {
    if (location.coords) {
      load();
    }
  }, [location.coords, load]);

  const isRefreshing = shift.isLoading || location.isRequesting;

  if (location.error && !location.hasPermission) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ textAlign: 'center', marginBottom: 12 }}>
          Ошибка геолокации: {location.error}
        </Text>
        <Button title="Открыть настройки" onPress={() => location.openSettings()} />
        <View style={{ height: 8 }} />
        <Button title="Повторить" onPress={() => location.requestAndFetch()} />
      </View>
    );
  }

  if (shift.error) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ textAlign: 'center', marginBottom: 12 }}>
          Ошибка загрузки: {shift.error}
        </Text>
        <Button title="Повторить" onPress={load} />
      </View>
    );
  }

  if (!shift.isLoading && shift.items.length === 0 && location.coords) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ marginBottom: 12 }}>Смены не найдены</Text>
        <Button title="Обновить" onPress={load} />
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={{ padding: 16, gap: 12 }}
      data={shift.items}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <ShiftCard item={item} onPress={() => navigation.navigate('Details', { id: item.id })} />
      )}
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={load} />}
    />
  );
});
