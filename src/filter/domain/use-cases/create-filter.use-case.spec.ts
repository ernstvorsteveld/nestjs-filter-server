import { Test, TestingModule } from '@nestjs/testing';
import { Filter } from '../entities/filter.entity';
import { createFilterId } from '../value-objects/filter-id';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { CreateFilterUseCase } from './create-filter.use-case';
import {
  sampleComplexExpression,
  sampleComplexExpressionCommand,
} from '../../testing/filter-expression.fixtures';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');

describe('CreateFilterUseCase', () => {
  let useCase: CreateFilterUseCase;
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
        CreateFilterUseCase,
        {
          provide: FILTER_REPOSITORY,
          useValue: repository,
        },
      ],
    }).compile();

    useCase = module.get(CreateFilterUseCase);
  });

  it('creates a filter through the repository port', async () => {
    const persisted = Filter.reconstitute({
      id: filterId,
      expression: sampleComplexExpression,
      createdAt: new Date('2026-01-01T00:00:00.000Z'),
    });
    repository.save.mockResolvedValue(persisted);

    const result = await useCase.execute({
      expression: sampleComplexExpressionCommand,
    });

    expect(repository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        expression: expect.objectContaining({ type: 'and' }),
      }),
    );
    expect(result).toBe(persisted);
  });
});
