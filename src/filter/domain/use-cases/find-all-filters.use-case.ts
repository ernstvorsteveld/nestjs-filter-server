import { Inject, Injectable } from '@nestjs/common';
import { Filter } from '../entities/filter.entity';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';

@Injectable()
export class FindAllFiltersUseCase {
  constructor(
    @Inject(FILTER_REPOSITORY)
    private readonly filterRepository: FilterRepositoryPort,
  ) {}

  execute(): Promise<Filter[]> {
    return this.filterRepository.findAll();
  }
}
