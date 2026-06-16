import { FilterAttribute } from '../domain/value-objects/filter-attribute';
import { FilterCriterion } from '../domain/value-objects/filter-criterion';
import {
  AndExpression,
  CriterionExpression,
  OrExpression,
} from '../domain/value-objects/filter-expression';
import { FilterExpressionCommand } from '../domain/use-cases/commands/filter-expression.command';
import { FilterExpressionDto } from '../adapters/in/http/dto/create-filter.dto';

const statusCriterion = FilterCriterion.create({
  attribute: FilterAttribute.create({
    name: 'status',
    businessObject: 'order',
  }),
  values: ['open'],
});

const priorityCriterion = FilterCriterion.create({
  attribute: FilterAttribute.create({
    name: 'priority',
    businessObject: 'order',
  }),
  values: ['high'],
});

const regionCriterion = FilterCriterion.create({
  attribute: FilterAttribute.create({
    name: 'region',
    businessObject: 'order',
  }),
  values: ['EU'],
});

export const sampleComplexExpression = AndExpression.create([
  CriterionExpression.create(statusCriterion),
  OrExpression.create([
    CriterionExpression.create(priorityCriterion),
    CriterionExpression.create(regionCriterion),
  ]),
]);

export const sampleComplexExpressionCommand: FilterExpressionCommand = {
  type: 'and',
  operands: [
    {
      type: 'criterion',
      criterion: {
        attribute: { name: 'status', businessObject: 'order' },
        values: ['open'],
      },
    },
    {
      type: 'or',
      operands: [
        {
          type: 'criterion',
          criterion: {
            attribute: { name: 'priority', businessObject: 'order' },
            values: ['high'],
          },
        },
        {
          type: 'criterion',
          criterion: {
            attribute: { name: 'region', businessObject: 'order' },
            values: ['EU'],
          },
        },
      ],
    },
  ],
};

export const sampleComplexExpressionDto: FilterExpressionDto =
  sampleComplexExpressionCommand;

export const updatedComplexExpressionCommand: FilterExpressionCommand = {
  type: 'or',
  operands: [
    {
      type: 'criterion',
      criterion: {
        attribute: { name: 'priority', businessObject: 'order' },
        values: ['low'],
      },
    },
  ],
};

export const updatedComplexExpressionDto: FilterExpressionDto =
  updatedComplexExpressionCommand;
