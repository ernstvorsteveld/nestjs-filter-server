import { Test, TestingModule } from '@nestjs/testing';
import { Filter } from '../entities/filter.entity';
import { createFilterId } from '../value-objects/filter-id';
import { FilterNotFoundError } from '../errors/filter-not-found.error';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { UpdateFilterUseCase } from './update-filter.use-case';
import {
  sampleComplexExpression,
  updatedComplexExpressionCommand,
} from '../../testing/filter-expression.fixtures';
import { FilterCommandMapper } from './mappers/filter-command.mapper';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');
const updatedExpression = FilterCommandMapper.toDomainExpression(
  updatedComplexExpressionCommand,
);

describe('UpdateFilterUseCase', () => {
  let useCase: UpdateFilterUseCase;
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
        UpdateFilterUseCase,
        {
          provide: FILTER_REPOSITORY,
          useValue: repository,
        },
      ],
    }).compile();

    useCase = module.get(UpdateFilterUseCase);
  });

  it('updates an existing filter through the repository port', async () => {
    const existing = Filter.reconstitute({
      id: filterId,
      expression: sampleComplexExpression,
      createdAt: new Date('2026-01-01T00:00:00.000Z'),
    });
    const updated = existing.withUpdates({ expression: updatedExpression });
    repository.findById.mockResolvedValue(existing);
    repository.update.mockResolvedValue(updated);

    const result = await useCase.execute({
      id: '550e8400-e29b-41d4-a716-446655440000',
      expression: updatedComplexExpressionCommand,
    });

    expect(repository.findById).toHaveBeenCalledWith(filterId);
    expect(repository.update).toHaveBeenCalledWith(updated);
    expect(result).toBe(updated);
  });

  it('throws FilterNotFoundError when the filter does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute({
        id: '550e8400-e29b-41d4-a716-446655440099',
        expression: updatedComplexExpressionCommand,
      }),
    ).rejects.toThrow(FilterNotFoundError);
  });
});
