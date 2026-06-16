import { Test, TestingModule } from '@nestjs/testing';
import { Filter } from '../entities/filter.entity';
import { createFilterId } from '../value-objects/filter-id';
import { FilterNotFoundError } from '../errors/filter-not-found.error';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { FindFilterByIdUseCase } from './find-filter-by-id.use-case';
import { sampleComplexExpression } from '../../testing/filter-expression.fixtures';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');

describe('FindFilterByIdUseCase', () => {
  let useCase: FindFilterByIdUseCase;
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
        FindFilterByIdUseCase,
        {
          provide: FILTER_REPOSITORY,
          useValue: repository,
        },
      ],
    }).compile();

    useCase = module.get(FindFilterByIdUseCase);
  });

  it('returns the filter when it exists', async () => {
    const filter = Filter.reconstitute({
      id: filterId,
      expression: sampleComplexExpression,
      createdAt: new Date('2026-01-01T00:00:00.000Z'),
    });
    repository.findById.mockResolvedValue(filter);

    const result = await useCase.execute('550e8400-e29b-41d4-a716-446655440000');

    expect(repository.findById).toHaveBeenCalledWith(filterId);
    expect(result).toBe(filter);
  });

  it('throws FilterNotFoundError when the filter does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute('550e8400-e29b-41d4-a716-446655440099'),
    ).rejects.toThrow(FilterNotFoundError);
  });
});
