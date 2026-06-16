import { FilterAttribute } from '../../value-objects/filter-attribute';
import { FilterCriterion } from '../../value-objects/filter-criterion';
import {
  AndExpression,
  CriterionExpression,
  FilterExpression,
  OrExpression,
} from '../../value-objects/filter-expression';
import { createFilterId, FilterId } from '../../value-objects/filter-id';
import { FilterCriterionCommand } from '../commands/filter-criterion.command';
import { FilterExpressionCommand } from '../commands/filter-expression.command';

export class FilterCommandMapper {
  static toFilterId(id: string): FilterId {
    return createFilterId(id);
  }

  static toDomainExpression(
    command: FilterExpressionCommand,
  ): FilterExpression {
    switch (command.type) {
      case 'criterion':
        return CriterionExpression.create(
          FilterCommandMapper.toDomainCriterion(command.criterion),
        );
      case 'and':
        return AndExpression.create(
          command.operands.map((operand) =>
            FilterCommandMapper.toDomainExpression(operand),
          ),
        );
      case 'or':
        return OrExpression.create(
          command.operands.map((operand) =>
            FilterCommandMapper.toDomainExpression(operand),
          ),
        );
    }
  }

  private static toDomainCriterion(
    command: FilterCriterionCommand,
  ): FilterCriterion {
    return FilterCriterion.create({
      attribute: FilterAttribute.create({
        name: command.attribute.name,
        businessObject: command.attribute.businessObject,
      }),
      values: command.values,
    });
  }
}
