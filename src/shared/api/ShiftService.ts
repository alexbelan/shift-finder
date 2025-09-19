import { apiClient } from './client';
import { Shift, ShiftListResponseSchema } from '../../entities/shift/schema';

export async function fetchShiftsByCoords(lat: number, lon: number): Promise<Shift[]> {
  // Примерный путь/параметры; при необходимости скорректируем
  const params = { lat, lon } as const;
  const { data } = await apiClient.get('/shift', { params });

  // Ожидаем, что сервер вернёт объект с полем data: Shift[]
  const parsed = ShiftListResponseSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error('Invalid response format');
  }
  return parsed.data.data;
}
