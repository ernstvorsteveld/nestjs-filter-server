import { Inject, Injectable } from '@nestjs/common';
import { Filter } from '../entities/filter.entity';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { CreateFilterCommand } from './commands/create-filter.command';
import { FilterCommandMapper } from './mappers/filter-command.mapper';

@Injectable()
export class CreateFilterUseCase {
  constructor(
    @Inject(FILTER_REPOSITORY)
    private readonly filterRepository: FilterRepositoryPort,
  ) {}

  execute(command: CreateFilterCommand): Promise<Filter> {
    const filter = Filter.create({
      expression: FilterCommandMapper.toDomainExpression(command.expression),
    });
    return this.filterRepository.save(filter);
  }
}
