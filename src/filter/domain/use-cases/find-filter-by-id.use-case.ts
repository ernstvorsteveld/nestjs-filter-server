import { Inject, Injectable } from '@nestjs/common';
import { Filter } from '../entities/filter.entity';
import { FilterNotFoundError } from '../errors/filter-not-found.error';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { FilterCommandMapper } from './mappers/filter-command.mapper';

@Injectable()
export class FindFilterByIdUseCase {
  constructor(
    @Inject(FILTER_REPOSITORY)
    private readonly filterRepository: FilterRepositoryPort,
  ) {}

  async execute(id: string): Promise<Filter> {
    const filterId = FilterCommandMapper.toFilterId(id);
    const filter = await this.filterRepository.findById(filterId);

    if (!filter) {
      throw new FilterNotFoundError(filterId);
    }

    return filter;
  }
}
