import { apiClient } from './client';
import { Shift, normalizeShift } from '../../entities/shift/schema';

export async function fetchShiftsByCoords(lat: number, lon: number): Promise<Shift[]> {
  // Примерный путь/параметры; при необходимости скорректируем
  const params = { lat, lon } as const;
  const { data } = await apiClient.get('/shift', { params });
  const list: any[] = Array.isArray((data as any)?.data) ? (data as any).data : [];
  return list.map(normalizeShift);
}
