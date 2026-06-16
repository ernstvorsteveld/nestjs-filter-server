import { Filter } from '../../../domain/entities/filter.entity';
import { createFilterId } from '../../../domain/value-objects/filter-id';
import { InMemoryFilterRepository } from './in-memory-filter.repository';
import {
  sampleComplexExpression,
  updatedComplexExpressionCommand,
} from '../../../testing/filter-expression.fixtures';
import { FilterCommandMapper } from '../../../domain/use-cases/mappers/filter-command.mapper';

const missingFilterId = createFilterId('550e8400-e29b-41d4-a716-446655440099');
const updatedExpression = FilterCommandMapper.toDomainExpression(
  updatedComplexExpressionCommand,
);

describe('InMemoryFilterRepository', () => {
  let repository: InMemoryFilterRepository;

  beforeEach(() => {
    repository = new InMemoryFilterRepository();
  });

  it('saves a filter with a generated uuid', async () => {
    const created = Filter.create({ expression: sampleComplexExpression });

    const saved = await repository.save(created);

    expect(saved.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );
    expect(saved.expression).toEqual(sampleComplexExpression);
    expect(saved.createdAt).toEqual(created.createdAt);
  });

  it('finds all saved filters', async () => {
    await repository.save(Filter.create({ expression: sampleComplexExpression }));
    await repository.save(Filter.create({ expression: updatedExpression }));

    const filters = await repository.findAll();

    expect(filters).toHaveLength(2);
  });

  it('finds a filter by id', async () => {
    const saved = await repository.save(
      Filter.create({ expression: sampleComplexExpression }),
    );

    const found = await repository.findById(saved.id);

    expect(found).toEqual(saved);
  });

  it('returns null when a filter is not found by id', async () => {
    const found = await repository.findById(missingFilterId);

    expect(found).toBeNull();
  });

  it('updates an existing filter', async () => {
    const saved = await repository.save(
      Filter.create({ expression: sampleComplexExpression }),
    );
    const updated = saved.withUpdates({ expression: updatedExpression });

    const result = await repository.update(updated);

    expect(result.expression).toEqual(updatedExpression);
    expect(await repository.findById(saved.id)).toEqual(updated);
  });

  it('deletes an existing filter', async () => {
    const saved = await repository.save(
      Filter.create({ expression: sampleComplexExpression }),
    );

    const deleted = await repository.delete(saved.id);

    expect(deleted).toBe(true);
    expect(await repository.findById(saved.id)).toBeNull();
  });

  it('returns false when deleting a non-existent filter', async () => {
    const deleted = await repository.delete(missingFilterId);

    expect(deleted).toBe(false);
  });
});
