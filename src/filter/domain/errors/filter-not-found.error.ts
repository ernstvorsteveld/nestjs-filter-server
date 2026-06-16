import { FilterId } from '../value-objects/filter-id';

export class FilterNotFoundError extends Error {
  constructor(id: FilterId) {
    super(`Filter with id ${id} not found`);
    this.name = 'FilterNotFoundError';
  }
}
