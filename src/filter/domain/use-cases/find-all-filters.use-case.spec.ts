import { Test, TestingModule } from '@nestjs/testing';
import { Filter } from '../entities/filter.entity';
import { createFilterId } from '../value-objects/filter-id';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { FindAllFiltersUseCase } from './find-all-filters.use-case';
import { sampleComplexExpression } from '../../testing/filter-expression.fixtures';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');

describe('FindAllFiltersUseCase', () => {
  let useCase: FindAllFiltersUseCase;
  let repository: jest.Mocked<FilterRepositoryPort>;

  beforeEach(async () => {
    repository = {
      save: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindAllFiltersUseCase,
        {
          provide: FILTER_REPOSITORY,
          useValue: repository,
        },
      ],
    }).compile();

    useCase = module.get(FindAllFiltersUseCase);
  });

  it('returns all filters from the repository port', async () => {
    const filters = [
      Filter.reconstitute({
        id: filterId,
        expression: sampleComplexExpression,
        createdAt: new Date('2026-01-01T00:00:00.000Z'),
      }),
    ];
    repository.findAll.mockResolvedValue(filters);

    const result = await useCase.execute();

    expect(repository.findAll).toHaveBeenCalled();
    expect(result).toBe(filters);
  });
});
