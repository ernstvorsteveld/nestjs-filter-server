import { Filter } from '../entities/filter.entity';
import { FilterId } from '../value-objects/filter-id';

export interface FilterRepositoryPort {
  save(filter: Filter): Promise<Filter>;
  findAll(): Promise<Filter[]>;
  findById(id: FilterId): Promise<Filter | null>;
  update(filter: Filter): Promise<Filter>;
  delete(id: FilterId): Promise<boolean>;
}
