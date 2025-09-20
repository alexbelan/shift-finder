import React from 'react';
import { observer } from 'mobx-react-lite';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Text, View, StyleSheet, Image, ScrollView } from 'react-native';
import type { Shift } from '@/types/shift';
import { useRootStore } from '@/store';

export const ShiftDetailsScreen = observer(() => {
  const route = useRoute<RouteProp<Record<string, { id: string }>, string>>();
  const { shift } = useRootStore();
  const id = String((route.params as any)?.id ?? '');
  const item = shift.items.find((s: Shift) => String(s.id) === id);

  if (!item) {
    return (
      <View style={styles.centered}>
        <Text>Смена не найдена</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        {!!item.logo && (
          <Image
            source={{ uri: item.logo }}
            style={styles.logo}
            resizeMode="cover"
          />
        )}
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.companyName}</Text>
          <Text style={styles.muted} numberOfLines={2}>
            {item.address}
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Параметры</Text>
        <Text>
          {item.dateStartByCity} • {item.timeStartByCity}–{item.timeEndByCity}
        </Text>
        <Text>Тип: {item.workTypes || '—'}</Text>
        <Text>Оплата: {item.priceWorker} ₽</Text>
        <Text>
          Рейтинг: {item.customerRating} ({item.customerFeedbacksCount})
        </Text>
        <Text>
          Набрано: {item.currentWorkers} / {item.planWorkers}
        </Text>
      </View>
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    padding: 16,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#f3f3f3',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  muted: {
    color: '#666',
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 12,
    gap: 6,
  },
});
