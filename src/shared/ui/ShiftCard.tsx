import React, { memo } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Shift } from '@typings/shift';

type Props = {
  item: Shift;
  onPress?: () => void;
};

export const ShiftCard = memo(function ShiftCard({ item, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.row}>
        {!!item.logo && (
          <Image
            source={{ uri: item.logo }}
            style={styles.logo}
            resizeMode="cover"
          />
        )}
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>
            {item.companyName}
          </Text>
          <Text style={styles.muted} numberOfLines={1}>
            {item.workTypes}
          </Text>
          <Text style={styles.muted} numberOfLines={1}>
            {item.address}
          </Text>
          <Text style={styles.date}>
            {item.dateStartByCity} • {item.timeStartByCity}–{item.timeEndByCity}
          </Text>
        </View>
        <View style={styles.right}>
          <Text style={styles.price}>{item.priceWorker} ₽</Text>
          <Text style={styles.muted}>
            ★ {item.customerRating} ({item.customerFeedbacksCount})
          </Text>
          <Text style={styles.muted}>
            {item.currentWorkers}/{item.planWorkers}
          </Text>
        </View>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#f3f3f3',
  },
  title: {
    fontWeight: '600',
  },
  muted: {
    color: '#666',
  },
  date: {
    marginTop: 4,
  },
  right: {
    alignItems: 'flex-end',
  },
  price: {
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
});
