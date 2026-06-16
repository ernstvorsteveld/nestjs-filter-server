import { Filter } from './filter.entity';
import { createFilterId } from '../value-objects/filter-id';
import {
  sampleComplexExpression,
  updatedComplexExpressionCommand,
} from '../../testing/filter-expression.fixtures';
import { FilterCommandMapper } from '../use-cases/mappers/filter-command.mapper';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');

const updatedExpression = FilterCommandMapper.toDomainExpression(
  updatedComplexExpressionCommand,
);

describe('Filter', () => {
  it('creates a filter with a placeholder id', () => {
    const filter = Filter.create({ expression: sampleComplexExpression });

    expect(filter.id).toBe('');
    expect(filter.expression).toEqual(sampleComplexExpression);
    expect(filter.createdAt).toBeInstanceOf(Date);
  });

  it('reconstitutes a persisted filter', () => {
    const createdAt = new Date('2026-01-01T00:00:00.000Z');
    const filter = Filter.reconstitute({
      id: filterId,
      expression: sampleComplexExpression,
      createdAt,
    });

    expect(filter.id).toBe(filterId);
    expect(filter.expression).toEqual(sampleComplexExpression);
    expect(filter.createdAt).toBe(createdAt);
  });

  it('applies updates while preserving unchanged fields', () => {
    const createdAt = new Date('2026-01-01T00:00:00.000Z');
    const filter = Filter.reconstitute({
      id: filterId,
      expression: sampleComplexExpression,
      createdAt,
    });

    const updated = filter.withUpdates({ expression: updatedExpression });

    expect(updated.id).toBe(filterId);
    expect(updated.expression).toEqual(updatedExpression);
    expect(updated.createdAt).toBe(createdAt);
  });
});
