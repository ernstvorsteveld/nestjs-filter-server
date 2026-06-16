import {
  AndExpression,
  CriterionExpression,
  OrExpression,
} from './filter-expression';
import { FilterAttribute } from './filter-attribute';
import { FilterCriterion } from './filter-criterion';

describe('FilterExpression', () => {
  const statusCriterion = FilterCriterion.create({
    attribute: FilterAttribute.create({ name: 'status', businessObject: 'order' }),
    values: ['open'],
  });

  it('creates a criterion expression', () => {
    const expression = CriterionExpression.create(statusCriterion);

    expect(expression.type).toBe('criterion');
    expect(expression.criterion).toBe(statusCriterion);
  });

  it('creates an and expression', () => {
    const expression = AndExpression.create([
      CriterionExpression.create(statusCriterion),
    ]);

    expect(expression.type).toBe('and');
    expect(expression.operands).toHaveLength(1);
  });

  it('creates an or expression', () => {
    const expression = OrExpression.create([
      CriterionExpression.create(statusCriterion),
    ]);

    expect(expression.type).toBe('or');
    expect(expression.operands).toHaveLength(1);
  });
});
