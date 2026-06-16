import { Filter } from '../../../../domain/entities/filter.entity';
import { createFilterId } from '../../../../domain/value-objects/filter-id';
import { FilterHttpMapper } from './filter-http.mapper';
import {
  sampleComplexExpression,
  sampleComplexExpressionDto,
  updatedComplexExpressionDto,
} from '../../../../testing/filter-expression.fixtures';
import { FilterCommandMapper } from '../../../../domain/use-cases/mappers/filter-command.mapper';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');
const updatedExpression = FilterCommandMapper.toDomainExpression(
  updatedComplexExpressionDto,
);

describe('FilterHttpMapper', () => {
  const filter = Filter.reconstitute({
    id: filterId,
    expression: sampleComplexExpression,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
  });

  it('maps create dto to command', () => {
    expect(
      FilterHttpMapper.toCreateCommand({ expression: sampleComplexExpressionDto }),
    ).toEqual({
      expression: sampleComplexExpressionDto,
    });
  });

  it('maps update dto to command', () => {
    expect(
      FilterHttpMapper.toUpdateCommand('550e8400-e29b-41d4-a716-446655440000', {
        expression: updatedComplexExpressionDto,
      }),
    ).toEqual({
      id: '550e8400-e29b-41d4-a716-446655440000',
      expression: updatedComplexExpressionDto,
    });
  });

  it('maps id to delete command', () => {
    expect(
      FilterHttpMapper.toDeleteCommand('550e8400-e29b-41d4-a716-446655440000'),
    ).toEqual({ id: '550e8400-e29b-41d4-a716-446655440000' });
  });

  it('maps filter to response dto', () => {
    expect(FilterHttpMapper.toResponse(filter)).toEqual({
      id: '550e8400-e29b-41d4-a716-446655440000',
      expression: sampleComplexExpressionDto,
      createdAt: '2026-01-01T00:00:00.000Z',
    });
  });

  it('maps filter list to response dto list', () => {
    expect(FilterHttpMapper.toResponseList([filter])).toEqual([
      {
        id: '550e8400-e29b-41d4-a716-446655440000',
        expression: sampleComplexExpressionDto,
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ]);
  });
});
