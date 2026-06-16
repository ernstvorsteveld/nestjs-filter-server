import { Test, TestingModule } from '@nestjs/testing';
import { Filter } from '../../../domain/entities/filter.entity';
import { createFilterId } from '../../../domain/value-objects/filter-id';
import { CreateFilterUseCase } from '../../../domain/use-cases/create-filter.use-case';
import { FindAllFiltersUseCase } from '../../../domain/use-cases/find-all-filters.use-case';
import { FindFilterByIdUseCase } from '../../../domain/use-cases/find-filter-by-id.use-case';
import { UpdateFilterUseCase } from '../../../domain/use-cases/update-filter.use-case';
import { DeleteFilterUseCase } from '../../../domain/use-cases/delete-filter.use-case';
import { FilterController } from './filter.controller';
import {
  sampleComplexExpression,
  sampleComplexExpressionDto,
  updatedComplexExpressionDto,
} from '../../../testing/filter-expression.fixtures';
import { FilterCommandMapper } from '../../../domain/use-cases/mappers/filter-command.mapper';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');
const updatedExpression = FilterCommandMapper.toDomainExpression(
  updatedComplexExpressionDto,
);

describe('FilterController', () => {
  let controller: FilterController;
  let createFilterUseCase: { execute: jest.Mock };
  let findAllFiltersUseCase: { execute: jest.Mock };
  let findFilterByIdUseCase: { execute: jest.Mock };
  let updateFilterUseCase: { execute: jest.Mock };
  let deleteFilterUseCase: { execute: jest.Mock };

  const filter = Filter.reconstitute({
    id: filterId,
    expression: sampleComplexExpression,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
  });

  const filterResponse = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    expression: sampleComplexExpressionDto,
    createdAt: '2026-01-01T00:00:00.000Z',
  };

  beforeEach(async () => {
    createFilterUseCase = { execute: jest.fn() };
    findAllFiltersUseCase = { execute: jest.fn() };
    findFilterByIdUseCase = { execute: jest.fn() };
    updateFilterUseCase = { execute: jest.fn() };
    deleteFilterUseCase = { execute: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilterController],
      providers: [
        {
          provide: CreateFilterUseCase,
          useValue: createFilterUseCase,
        },
        {
          provide: FindAllFiltersUseCase,
          useValue: findAllFiltersUseCase,
        },
        {
          provide: FindFilterByIdUseCase,
          useValue: findFilterByIdUseCase,
        },
        {
          provide: UpdateFilterUseCase,
          useValue: updateFilterUseCase,
        },
        {
          provide: DeleteFilterUseCase,
          useValue: deleteFilterUseCase,
        },
      ],
    }).compile();

    controller = module.get(FilterController);
  });

  it('creates a filter', async () => {
    createFilterUseCase.execute.mockResolvedValue(filter);

    const result = await controller.create({ expression: sampleComplexExpressionDto });

    expect(createFilterUseCase.execute).toHaveBeenCalledWith({
      expression: sampleComplexExpressionDto,
    });
    expect(result).toEqual(filterResponse);
  });

  it('returns all filters', async () => {
    findAllFiltersUseCase.execute.mockResolvedValue([filter]);

    const result = await controller.findAll();

    expect(findAllFiltersUseCase.execute).toHaveBeenCalled();
    expect(result).toEqual([filterResponse]);
  });

  it('returns a filter by id', async () => {
    findFilterByIdUseCase.execute.mockResolvedValue(filter);

    const result = await controller.findOne('550e8400-e29b-41d4-a716-446655440000');

    expect(findFilterByIdUseCase.execute).toHaveBeenCalledWith(
      '550e8400-e29b-41d4-a716-446655440000',
    );
    expect(result).toEqual(filterResponse);
  });

  it('updates a filter', async () => {
    const updated = filter.withUpdates({ expression: updatedExpression });
    updateFilterUseCase.execute.mockResolvedValue(updated);

    const result = await controller.update('550e8400-e29b-41d4-a716-446655440000', {
      expression: updatedComplexExpressionDto,
    });

    expect(updateFilterUseCase.execute).toHaveBeenCalledWith({
      id: '550e8400-e29b-41d4-a716-446655440000',
      expression: updatedComplexExpressionDto,
    });
    expect(result).toEqual({
      ...filterResponse,
      expression: updatedComplexExpressionDto,
    });
  });

  it('deletes a filter', async () => {
    deleteFilterUseCase.execute.mockResolvedValue(undefined);

    await controller.remove('550e8400-e29b-41d4-a716-446655440000');

    expect(deleteFilterUseCase.execute).toHaveBeenCalledWith({
      id: '550e8400-e29b-41d4-a716-446655440000',
    });
  });
});
