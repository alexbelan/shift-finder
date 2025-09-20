import { makeAutoObservable, runInAction } from 'mobx';
import { LocationService, Coordinates } from '@/services/LocationService';
import { getErrorMessage } from '@utils/error';

export class LocationStore {
  hasPermission: boolean = false;
  isRequesting: boolean = false;
  coords: Coordinates | null = null;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async requestAndFetch() {
    this.isRequesting = true;
    this.error = null;
    try {
      const ok = await LocationService.requestWhenInUsePermission();
      runInAction(() => {
        this.hasPermission = ok;
      });
      if (!ok) {
        throw new Error(
          'Доступ к геолокации отклонён. Разрешите доступ в настройках.',
        );
      }
      const coords = await LocationService.getCurrentCoordinates();
      runInAction(() => {
        this.coords = coords;
      });
    } catch (e: unknown) {
      runInAction(() => {
        this.error = getErrorMessage(e, 'Ошибка геолокации');
      });
    } finally {
      runInAction(() => {
        this.isRequesting = false;
      });
    }
  }

  async openSettings() {
    await LocationService.openAppSettings();
  }
}
