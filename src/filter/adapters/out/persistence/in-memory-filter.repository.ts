import { Injectable } from '@nestjs/common';
import { Filter } from '../../../domain/entities/filter.entity';
import { createFilterId, FilterId } from '../../../domain/value-objects/filter-id';
import { FilterRepositoryPort } from '../../../ports/out/filter-repository.port';

@Injectable()
export class InMemoryFilterRepository implements FilterRepositoryPort {
  private filters = new Map<FilterId, Filter>();

  save(filter: Filter): Promise<Filter> {
    const persisted = Filter.reconstitute({
      id: createFilterId(),
      expression: filter.expression,
      createdAt: filter.createdAt,
    });

    this.filters.set(persisted.id, persisted);
    return Promise.resolve(persisted);
  }

  findAll(): Promise<Filter[]> {
    return Promise.resolve([...this.filters.values()]);
  }

  findById(id: FilterId): Promise<Filter | null> {
    return Promise.resolve(this.filters.get(id) ?? null);
  }

  update(filter: Filter): Promise<Filter> {
    this.filters.set(filter.id, filter);
    return Promise.resolve(filter);
  }

  delete(id: FilterId): Promise<boolean> {
    return Promise.resolve(this.filters.delete(id));
  }
}
