import React from 'react';
import { observer } from 'mobx-react-lite';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Text, View } from 'react-native';
import { useRootStore } from '../../app/store/RootStore';

export const ShiftDetailsScreen = observer(() => {
  const route = useRoute<RouteProp<Record<string, { id: string }>, string>>();
  const { shift } = useRootStore();
  const id = String((route.params as any)?.id ?? '');
  const item = shift.items.find((s) => String(s.id) === id);

  if (!item) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Смена не найдена</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>{item.companyName}</Text>
      <Text>{item.address}</Text>
      <Text>
        {item.dateStartByCity} • {item.timeStartByCity}–{item.timeEndByCity}
      </Text>
      <Text>Тип: {item.workTypes}</Text>
      <Text>Оплата: {item.priceWorker} ₽</Text>
      <Text>
        Рейтинг: {item.customerRating} ({item.customerFeedbacksCount})
      </Text>
      <Text>
        Набрано: {item.currentWorkers} / {item.planWorkers}
      </Text>
    </View>
  );
});
