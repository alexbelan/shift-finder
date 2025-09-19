import { makeAutoObservable, runInAction } from 'mobx';
import { LocationService, Coordinates } from '../../shared/location/LocationService';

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
        throw new Error('Permission denied');
      }
      const coords = await LocationService.getCurrentCoordinates();
      runInAction(() => {
        this.coords = coords;
      });
    } catch (e: any) {
      runInAction(() => {
        this.error = e?.message ?? 'Location error';
      });
    } finally {
      runInAction(() => {
        this.isRequesting = false;
      });
    }
  }
}
