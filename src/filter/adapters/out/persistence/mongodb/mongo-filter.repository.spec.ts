import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { Filter } from '../../../../domain/entities/filter.entity';
import { createFilterId } from '../../../../domain/value-objects/filter-id';
import { FilterDocumentClass } from './filter.schema';
import { MongoFilterRepository } from './mongo-filter.repository';
import {
  sampleComplexExpression,
  sampleComplexExpressionCommand,
  updatedComplexExpressionCommand,
} from '../../../../testing/filter-expression.fixtures';
import { FilterCommandMapper } from '../../../../domain/use-cases/mappers/filter-command.mapper';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');
const updatedExpression = FilterCommandMapper.toDomainExpression(
  updatedComplexExpressionCommand,
);

describe('MongoFilterRepository', () => {
  let repository: MongoFilterRepository;
  let filterModel: {
    create: jest.Mock;
    find: jest.Mock;
    findById: jest.Mock;
    findByIdAndUpdate: jest.Mock;
    deleteOne: jest.Mock;
  };

  const createdAt = new Date('2026-01-01T00:00:00.000Z');

  const document = {
    _id: filterId,
    expression: sampleComplexExpressionCommand,
    createdAt,
  };

  beforeEach(async () => {
    filterModel = {
      create: jest.fn(),
      find: jest.fn(),
      findById: jest.fn(),
      findByIdAndUpdate: jest.fn(),
      deleteOne: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MongoFilterRepository,
        {
          provide: getModelToken(FilterDocumentClass.name),
          useValue: filterModel,
        },
      ],
    }).compile();

    repository = module.get(MongoFilterRepository);
  });

  it('saves a filter with a generated uuid', async () => {
    const filter = Filter.create({ expression: sampleComplexExpression });
    filterModel.create.mockResolvedValue(document);

    const result = await repository.save(filter);

    expect(filterModel.create).toHaveBeenCalledWith({
      _id: expect.stringMatching(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
      ),
      expression: sampleComplexExpressionCommand,
    });
    expect(result).toEqual(
      Filter.reconstitute({
        id: filterId,
        expression: sampleComplexExpression,
        createdAt,
      }),
    );
  });

  it('finds all filters', async () => {
    const exec = jest.fn().mockResolvedValue([document]);
    filterModel.find.mockReturnValue({ sort: () => ({ exec }) });

    const result = await repository.findAll();

    expect(filterModel.find).toHaveBeenCalled();
    expect(result).toHaveLength(1);
    expect(result[0].expression.type).toBe('and');
  });

  it('finds a filter by id', async () => {
    const exec = jest.fn().mockResolvedValue(document);
    filterModel.findById.mockReturnValue({ exec });

    const result = await repository.findById(filterId);

    expect(filterModel.findById).toHaveBeenCalledWith(filterId);
    expect(result?.expression.type).toBe('and');
  });

  it('returns null when a filter is not found by id', async () => {
    const exec = jest.fn().mockResolvedValue(null);
    filterModel.findById.mockReturnValue({ exec });

    const result = await repository.findById(filterId);

    expect(result).toBeNull();
  });

  it('updates a filter', async () => {
    const filter = Filter.reconstitute({
      id: filterId,
      expression: updatedExpression,
      createdAt,
    });
    const updatedDocument = {
      ...document,
      expression: updatedComplexExpressionCommand,
    };
    const exec = jest.fn().mockResolvedValue(updatedDocument);
    filterModel.findByIdAndUpdate.mockReturnValue({ exec });

    const result = await repository.update(filter);

    expect(filterModel.findByIdAndUpdate).toHaveBeenCalledWith(
      filterId,
      { expression: updatedComplexExpressionCommand },
      { new: true },
    );
    expect(result.expression.type).toBe('or');
  });

  it('deletes a filter', async () => {
    const exec = jest.fn().mockResolvedValue({ deletedCount: 1 });
    filterModel.deleteOne.mockReturnValue({ exec });

    const result = await repository.delete(filterId);

    expect(filterModel.deleteOne).toHaveBeenCalledWith({ _id: filterId });
    expect(result).toBe(true);
  });

  it('returns false when deleting a non-existent filter', async () => {
    const exec = jest.fn().mockResolvedValue({ deletedCount: 0 });
    filterModel.deleteOne.mockReturnValue({ exec });

    const result = await repository.delete(filterId);

    expect(result).toBe(false);
  });
});
