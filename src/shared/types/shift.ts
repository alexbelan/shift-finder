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

export type WorkTypeLike = {
  name?: string | null;
  nameOne?: string | null;
};

export type RawShift = {
  id?: string | number | null;
  logo?: string | null;
  address?: string | null;
  companyName?: string | null;
  dateStartByCity?: string | null;
  timeStartByCity?: string | null;
  timeEndByCity?: string | null;
  currentWorkers?: number | string | null;
  planWorkers?: number | string | null;
  workTypes?: string | WorkTypeLike[] | null;
  priceWorker?: number | string | null;
  customerFeedbacksCount?: number | string | null;
  customerRating?: number | string | null;
};
