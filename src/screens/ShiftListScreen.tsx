import React from 'react';
import { observer } from 'mobx-react-lite';
import {
  FlatList,
  RefreshControl,
  Text,
  View,
  Button,
  StyleSheet,
} from 'react-native';
import { ShiftCard } from '@ui/ShiftCard';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@typings/navigation';
import { useShiftList } from '@hooks/useShiftList';

type ShiftListScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const ShiftListScreen = observer(
  ({ navigation }: ShiftListScreenProps) => {
    const {
      items,
      isRefreshing,
      load,
      shiftError,
      locationError,
      hasPermission,
      requestAndFetch,
      openSettings,
      isEmpty,
    } = useShiftList();

    if (locationError && !hasPermission) {
      return (
        <View style={styles.centered}>
          <Text style={styles.centeredText}>
            Ошибка геолокации: {locationError}
          </Text>
          <Button title="Открыть настройки" onPress={openSettings} />
          <View style={styles.spacer} />
          <Button title="Повторить" onPress={requestAndFetch} />
        </View>
      );
    }

    if (shiftError) {
      return (
        <View style={styles.centered}>
          <Text style={styles.centeredText}>Ошибка загрузки: {shiftError}</Text>
          <Button title="Повторить" onPress={load} />
        </View>
      );
    }

    if (isEmpty) {
      return (
        <View style={styles.centered}>
          <Text style={styles.notFound}>Смены не найдены</Text>
          <Button title="Обновить" onPress={load} />
        </View>
      );
    }

    return (
      <FlatList
        contentContainerStyle={styles.listContent}
        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ShiftCard
            item={item}
            onPress={() => navigation.navigate('Details', { id: item.id })}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={load} />
        }
      />
    );
  },
);

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  centeredText: {
    textAlign: 'center',
    marginBottom: 12,
  },
  spacer: {
    height: 8,
  },
  notFound: {
    marginBottom: 12,
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
});
