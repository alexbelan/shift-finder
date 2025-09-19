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
  customerRating: number; // 0..5
};

export function normalizeShift(raw: any): Shift {
  const idSource = String(
    raw?.id ??
      `${raw?.companyName ?? ''}-${raw?.dateStartByCity ?? ''}-${raw?.timeStartByCity ?? ''}-${raw?.address ?? ''}`,
  );
  const ratingNum = Number(raw?.customerRating);
  const rating = isFinite(ratingNum) ? Math.min(5, Math.max(0, ratingNum)) : 0;
  return {
    id: idSource,
    logo: typeof raw?.logo === 'string' ? raw.logo : undefined,
    address: typeof raw?.address === 'string' ? raw.address : '',
    companyName: typeof raw?.companyName === 'string' ? raw.companyName : '',
    dateStartByCity: typeof raw?.dateStartByCity === 'string' ? raw.dateStartByCity : '',
    timeStartByCity: typeof raw?.timeStartByCity === 'string' ? raw.timeStartByCity : '',
    timeEndByCity: typeof raw?.timeEndByCity === 'string' ? raw.timeEndByCity : '',
    currentWorkers: Number(raw?.currentWorkers) || 0,
    planWorkers: Number(raw?.planWorkers) || 0,
    workTypes: typeof raw?.workTypes === 'string' ? raw.workTypes : '',
    priceWorker: Number(raw?.priceWorker) || 0,
    customerFeedbacksCount: Number(raw?.customerFeedbacksCount) || 0,
    customerRating: rating,
  };
}
