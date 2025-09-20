import { useCallback, useEffect, useMemo } from 'react';
import { useRootStore } from '@/store';

export function useShiftList() {
  const { location, shift } = useRootStore();

  const load = useCallback(async () => {
    if (!location.coords) return;
    const { latitude, longitude } = location.coords;
    await shift.fetchByLocation(latitude, longitude);
  }, [location.coords, shift]);

  useEffect(() => {
    if (!location.coords && !location.isRequesting) {
      location.requestAndFetch();
    }
  }, [location]);

  useEffect(() => {
    if (location.coords) {
      load();
    }
  }, [location.coords, load]);

  const isRefreshing = shift.isLoading || location.isRequesting;

  const handleRequestAndFetch = useCallback(() => {
    location.requestAndFetch();
  }, [location]);

  const handleOpenSettings = useCallback(() => {
    location.openSettings();
  }, [location]);

  return useMemo(
    () => ({
      items: shift.items,
      isRefreshing,
      load,
      shiftError: shift.error,
      locationError: location.error,
      hasPermission: location.hasPermission,
      requestAndFetch: handleRequestAndFetch,
      openSettings: handleOpenSettings,
      isEmpty:
        !shift.isLoading &&
        shift.items.length === 0 &&
        Boolean(location.coords),
    }),
    [
      shift.items,
      isRefreshing,
      load,
      shift.error,
      shift.isLoading,
      location.error,
      location.hasPermission,
      location.coords,
      handleRequestAndFetch,
      handleOpenSettings,
    ],
  );
}
