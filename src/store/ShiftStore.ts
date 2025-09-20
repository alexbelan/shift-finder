import { makeAutoObservable, runInAction } from 'mobx';
import { Shift } from '@typings/shift';
import { fetchShiftsByCoords } from '@api/shift';
import { getErrorMessage } from '@utils/error';

export class ShiftStore {
  isLoading: boolean = false;
  error: string | null = null;
  items: Shift[] = [];
  selectedId: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  get selected(): Shift | null {
    if (!this.selectedId) return null;
    return (
      this.items.find(s => String(s.id) === String(this.selectedId)) ?? null
    );
  }

  select(id: string) {
    this.selectedId = id;
  }

  clear() {
    this.items = [];
    this.selectedId = null;
    this.error = null;
  }

  async fetchByLocation(lat: number, lon: number) {
    this.isLoading = true;
    this.error = null;
    try {
      const data = await fetchShiftsByCoords(lat, lon);
      runInAction(() => {
        this.items = data;
      });
    } catch (e: unknown) {
      runInAction(() => {
        this.error = getErrorMessage(e, 'Не удалось загрузить смены');
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }
}
