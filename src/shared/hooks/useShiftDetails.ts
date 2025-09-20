import { useMemo } from 'react';
import { useRootStore } from '@/store';
import { useRoute, RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '@typings/navigation';
import type { Shift } from '@typings/shift';

export function useShiftDetails() {
  const route = useRoute<RouteProp<RootStackParamList, 'Details'>>();
  const { shift } = useRootStore();
  const id = route.params?.id ?? '';

  const item = useMemo<Shift | undefined>(() => {
    return shift.items.find((shiftItem: Shift) => String(shiftItem.id) === id);
  }, [shift.items, id]);

  return { item };
}
