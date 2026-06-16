import { createFilterId } from '../../../../domain/value-objects/filter-id';
import { FilterDocumentMapper } from './filter-document.mapper';
import { FilterDocument } from './filter.schema';
import {
  sampleComplexExpression,
  sampleComplexExpressionCommand,
} from '../../../../testing/filter-expression.fixtures';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');

describe('FilterDocumentMapper', () => {
  it('maps a mongoose document with a complex expression to a domain filter', () => {
    const createdAt = new Date('2026-01-01T00:00:00.000Z');
    const document = {
      _id: filterId,
      expression: sampleComplexExpressionCommand,
      createdAt,
    } as unknown as FilterDocument;

    const filter = FilterDocumentMapper.toDomain(document);

    expect(filter.id).toBe(filterId);
    expect(filter.createdAt).toBe(createdAt);
    expect(filter.expression.type).toBe('and');
  });

  it('maps a domain expression to a persistence document', () => {
    expect(
      FilterDocumentMapper.toPersistenceExpression(sampleComplexExpression),
    ).toEqual(sampleComplexExpressionCommand);
  });
});
