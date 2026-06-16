import { Inject, Injectable } from '@nestjs/common';
import { DeleteFilterCommand } from './commands/delete-filter.command';
import { FilterNotFoundError } from '../errors/filter-not-found.error';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { FilterCommandMapper } from './mappers/filter-command.mapper';

@Injectable()
export class DeleteFilterUseCase {
  constructor(
    @Inject(FILTER_REPOSITORY)
    private readonly filterRepository: FilterRepositoryPort,
  ) {}

  async execute(command: DeleteFilterCommand): Promise<void> {
    const filterId = FilterCommandMapper.toFilterId(command.id);
    const deleted = await this.filterRepository.delete(filterId);

    if (!deleted) {
      throw new FilterNotFoundError(filterId);
    }
  }
}
