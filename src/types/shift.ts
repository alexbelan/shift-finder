export type Shift = {
  id: string;
  logo?: string;
  address: string;
  companyName: string;
  dateStartByCity: string;
  timeStartByCity: string;
  timeEndByCity: string;
  currentWorkers: number;
  planWorkers: number;
  workTypes: string;
  priceWorker: number;
  customerFeedbacksCount: number;
  customerRating: number;
};

type RawShift = {
  id?: string | number | null;
  logo?: string | null;
  address?: string | null;
  companyName?: string | null;
  dateStartByCity?: string | null;
  timeStartByCity?: string | null;
  timeEndByCity?: string | null;
  currentWorkers?: number | string | null;
  planWorkers?: number | string | null;
  workTypes?: string | null;
  priceWorker?: number | string | null;
  customerFeedbacksCount?: number | string | null;
  customerRating?: number | string | null;
} & Record<string, unknown>;

export function normalizeShift(raw: RawShift): Shift {
  const idSource = String(
    raw?.id ??
      `${raw?.companyName ?? ''}-${raw?.dateStartByCity ?? ''}-${raw?.timeStartByCity ?? ''}-${raw?.address ?? ''}`,
  );
  const ratingNum = Number(raw?.customerRating);
  const rating = isFinite(ratingNum) ? Math.min(5, Math.max(0, ratingNum)) : 0;
  const workTypesText = (() => {
    if (typeof raw?.workTypes === 'string') return raw.workTypes;
    if (Array.isArray((raw as any)?.workTypes)) {
      const arr = (
        (raw as any).workTypes as Array<Record<string, unknown>>
      ).map(w =>
        typeof w?.name === 'string'
          ? (w.name as string)
          : typeof (w as any)?.nameOne === 'string'
            ? ((w as any).nameOne as string)
            : '',
      );
      return arr.filter(Boolean).join(', ');
    }
    return '';
  })();
  const feedbacksCount = (() => {
    const val = raw?.customerFeedbacksCount;
    if (typeof val === 'number') return val;
    if (typeof val === 'string') {
      const m = val.match(/\d+/);
      return m ? Number(m[0]) : 0;
    }
    return 0;
  })();
  return {
    id: idSource,
    logo: typeof raw?.logo === 'string' ? raw.logo : undefined,
    address: typeof raw?.address === 'string' ? raw.address : '',
    companyName: typeof raw?.companyName === 'string' ? raw.companyName : '',
    dateStartByCity:
      typeof raw?.dateStartByCity === 'string' ? raw.dateStartByCity : '',
    timeStartByCity:
      typeof raw?.timeStartByCity === 'string' ? raw.timeStartByCity : '',
    timeEndByCity:
      typeof raw?.timeEndByCity === 'string' ? raw.timeEndByCity : '',
    currentWorkers: Number(raw?.currentWorkers) || 0,
    planWorkers: Number(raw?.planWorkers) || 0,
    workTypes: workTypesText,
    priceWorker: Number(raw?.priceWorker) || 0,
    customerFeedbacksCount: feedbacksCount,
    customerRating: rating,
  };
}
