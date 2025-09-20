import { apiClient } from './client';
import { Shift } from '@typings/shift';
import { normalizeShift } from '@utils/shift';

export async function fetchShiftsByCoords(
  lat: number,
  lon: number,
): Promise<Shift[]> {
  const { data } = await apiClient.get('/shifts/map-list-unauthorized', {
    params: { latitude: lat, longitude: lon },
  });
  type RawShift = Parameters<typeof normalizeShift>[0];
  const payload = data as Partial<{ data: RawShift[] }>;
  const list: RawShift[] = Array.isArray(payload?.data) ? payload.data : [];
  return list.map(normalizeShift);
}
