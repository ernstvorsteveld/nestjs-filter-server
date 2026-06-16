import { AndExpression, CriterionExpression, OrExpression } from '../../value-objects/filter-expression';
import { FilterExpressionCommand } from '../commands/filter-expression.command';
import { FilterCommandMapper } from './filter-command.mapper';
import {
  sampleComplexExpressionCommand,
  updatedComplexExpressionCommand,
} from '../../../testing/filter-expression.fixtures';

describe('FilterCommandMapper', () => {
  it('maps a criterion command to a domain expression', () => {
    const command: FilterExpressionCommand = {
      type: 'criterion',
      criterion: {
        attribute: { name: 'status', businessObject: 'order' },
        values: ['open'],
      },
    };

    const expression = FilterCommandMapper.toDomainExpression(command);

    expect(expression).toBeInstanceOf(CriterionExpression);
    expect(expression.type).toBe('criterion');
    if (expression instanceof CriterionExpression) {
      expect(expression.criterion.attribute.name).toBe('status');
      expect(expression.criterion.values).toEqual(['open']);
    }
  });

  it('maps a complex and/or command tree to domain expressions', () => {
    const expression = FilterCommandMapper.toDomainExpression(
      sampleComplexExpressionCommand,
    );

    expect(expression).toBeInstanceOf(AndExpression);
    if (expression instanceof AndExpression) {
      expect(expression.operands[0]).toBeInstanceOf(CriterionExpression);
      expect(expression.operands[1]).toBeInstanceOf(OrExpression);
    }
  });

  it('maps an updated expression command to domain', () => {
    const expression = FilterCommandMapper.toDomainExpression(
      updatedComplexExpressionCommand,
    );

    expect(expression).toBeInstanceOf(OrExpression);
  });

  it('maps a string to a filter id', () => {
    expect(
      FilterCommandMapper.toFilterId('550e8400-e29b-41d4-a716-446655440000'),
    ).toBe('550e8400-e29b-41d4-a716-446655440000');
  });
});
