import { Inject, Injectable } from '@nestjs/common';
import { Filter } from '../entities/filter.entity';
import { FilterNotFoundError } from '../errors/filter-not-found.error';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { UpdateFilterCommand } from './commands/update-filter.command';
import { FilterCommandMapper } from './mappers/filter-command.mapper';

@Injectable()
export class UpdateFilterUseCase {
  constructor(
    @Inject(FILTER_REPOSITORY)
    private readonly filterRepository: FilterRepositoryPort,
  ) {}

  async execute(command: UpdateFilterCommand): Promise<Filter> {
    const filterId = FilterCommandMapper.toFilterId(command.id);
    const existing = await this.filterRepository.findById(filterId);

    if (!existing) {
      throw new FilterNotFoundError(filterId);
    }

    const expression = command.expression
      ? FilterCommandMapper.toDomainExpression(command.expression)
      : undefined;
    const updated = existing.withUpdates({ expression });
    return this.filterRepository.update(updated);
  }
}
