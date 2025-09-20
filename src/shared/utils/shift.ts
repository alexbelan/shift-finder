import type { RawShift, Shift, WorkTypeLike } from '@typings/shift';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function toNumber(value: unknown, fallback: number = 0): number {
  const primitive = isRecord(value)
    ? undefined
    : (value as number | string | undefined | null);
  const parsed = +(primitive ?? 0);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function buildShiftId(raw: RawShift): string {
  const idSource =
    raw?.id ??
    `${raw?.companyName ?? ''}-${raw?.dateStartByCity ?? ''}-${raw?.timeStartByCity ?? ''}-${raw?.address ?? ''}`;
  return String(idSource);
}

function clampRating(rawRating: unknown): number {
  const ratingNum = toNumber(rawRating, 0);
  return isFinite(ratingNum) ? Math.min(5, Math.max(0, ratingNum)) : 0;
}

function normalizeWorkTypes(workTypes: RawShift['workTypes']): string {
  if (typeof workTypes === 'string') return workTypes;
  if (Array.isArray(workTypes)) {
    const workTypeNames = (workTypes as WorkTypeLike[]).map(
      (workType: WorkTypeLike) =>
        typeof workType?.name === 'string'
          ? workType.name
          : typeof workType?.nameOne === 'string'
            ? workType.nameOne
            : '',
    );
    return workTypeNames.filter(Boolean).join(', ');
  }
  return '';
}

function parseFeedbacksCount(value: unknown): number {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const digitsMatch = value.match(/\d+/);
    return digitsMatch ? +digitsMatch[0] : 0;
  }
  return 0;
}

export function normalizeShift(raw: RawShift): Shift {
  return {
    id: buildShiftId(raw),
    logo: typeof raw?.logo === 'string' ? raw.logo : undefined,
    address: typeof raw?.address === 'string' ? raw.address : '',
    companyName: typeof raw?.companyName === 'string' ? raw.companyName : '',
    dateStartByCity:
      typeof raw?.dateStartByCity === 'string' ? raw.dateStartByCity : '',
    timeStartByCity:
      typeof raw?.timeStartByCity === 'string' ? raw.timeStartByCity : '',
    timeEndByCity:
      typeof raw?.timeEndByCity === 'string' ? raw.timeEndByCity : '',
    currentWorkers: toNumber(raw?.currentWorkers, 0),
    planWorkers: toNumber(raw?.planWorkers, 0),
    workTypes: normalizeWorkTypes(raw?.workTypes),
    priceWorker: toNumber(raw?.priceWorker, 0),
    customerFeedbacksCount: parseFeedbacksCount(raw?.customerFeedbacksCount),
    customerRating: clampRating(raw?.customerRating),
  };
}

export const shiftMappers = {
  normalizeShift,
};
