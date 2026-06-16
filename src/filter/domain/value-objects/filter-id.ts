import { randomUUID } from 'crypto';

declare const filterIdBrand: unique symbol;

export type FilterId = string & { readonly [filterIdBrand]: true };

export function createFilterId(value: string = randomUUID()): FilterId {
  return value as FilterId;
}

export const EMPTY_FILTER_ID = '' as FilterId;
