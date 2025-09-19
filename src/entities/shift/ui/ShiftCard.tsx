import React, { memo } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Shift } from '../../shift/schema';

type Props = {
  item: Shift;
  onPress?: () => void;
};

export const ShiftCard = memo(function ShiftCard({ item, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#eee',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        {!!item.logo && (
          <Image
            source={{ uri: item.logo }}
            style={{ width: 48, height: 48, borderRadius: 8, backgroundColor: '#f3f3f3' }}
            resizeMode="cover"
          />
        )}
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: '600' }} numberOfLines={1}>
            {item.companyName}
          </Text>
          <Text style={{ color: '#666' }} numberOfLines={1}>
            {item.workTypes}
          </Text>
          <Text style={{ color: '#666' }} numberOfLines={1}>
            {item.address}
          </Text>
          <Text style={{ marginTop: 4 }}>
            {item.dateStartByCity} • {item.timeStartByCity}–{item.timeEndByCity}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontWeight: '700' }}>{item.priceWorker} ₽</Text>
          <Text style={{ color: '#666' }}>
            ★ {item.customerRating} ({item.customerFeedbacksCount})
          </Text>
          <Text style={{ color: '#666' }}>
            {item.currentWorkers}/{item.planWorkers}
          </Text>
        </View>
      </View>
    </Pressable>
  );
});
