import { apiClient } from './client';
import { Shift, normalizeShift } from '@/types/shift';

export async function fetchShiftsByCoords(
  lat: number,
  lon: number,
): Promise<Shift[]> {
  try {
    const { data } = await apiClient.get('/shifts/map-list-unauthorized', {
      params: { latitude: lat, longitude: lon },
    });
    type RawShift = Parameters<typeof normalizeShift>[0];
    const payload = data as Partial<{ data: RawShift[] }>;
    const list: RawShift[] = Array.isArray(payload?.data) ? payload.data : [];
    return list.map(normalizeShift);
  } catch (error) {
    throw error;
  }
}
