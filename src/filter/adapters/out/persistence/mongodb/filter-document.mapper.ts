import { Filter } from '../../../../domain/entities/filter.entity';
import { FilterAttribute } from '../../../../domain/value-objects/filter-attribute';
import { FilterCriterion } from '../../../../domain/value-objects/filter-criterion';
import {
  AndExpression,
  CriterionExpression,
  FilterExpression,
  OrExpression,
} from '../../../../domain/value-objects/filter-expression';
import { createFilterId } from '../../../../domain/value-objects/filter-id';
import {
  FilterDocument,
  FilterExpressionDocument,
  FilterCriterionDocumentClass,
} from './filter.schema';

export class FilterDocumentMapper {
  static toDomain(document: FilterDocument): Filter {
    return Filter.reconstitute({
      id: createFilterId(document._id),
      expression: FilterDocumentMapper.toDomainExpression(document.expression),
      createdAt: document.createdAt,
    });
  }

  static toPersistenceExpression(
    expression: FilterExpression,
  ): FilterExpressionDocument {
    if (expression instanceof CriterionExpression) {
      return {
        type: 'criterion',
        criterion: FilterDocumentMapper.toPersistenceCriterion(
          expression.criterion,
        ),
      };
    }

    if (expression instanceof AndExpression) {
      return {
        type: 'and',
        operands: expression.operands.map((operand) =>
          FilterDocumentMapper.toPersistenceExpression(operand),
        ),
      };
    }

    return {
      type: 'or',
      operands: (expression as OrExpression).operands.map((operand) =>
        FilterDocumentMapper.toPersistenceExpression(operand),
      ),
    };
  }

  private static toDomainExpression(
    document: FilterExpressionDocument,
  ): FilterExpression {
    switch (document.type) {
      case 'criterion':
        return CriterionExpression.reconstitute(
          FilterCriterion.reconstitute({
            attribute: FilterAttribute.reconstitute({
              name: document.criterion!.attribute.name,
              businessObject: document.criterion!.attribute.businessObject,
            }),
            values: [...document.criterion!.values],
          }),
        );
      case 'and':
        return AndExpression.reconstitute(
          document.operands!.map((operand) =>
            FilterDocumentMapper.toDomainExpression(operand),
          ),
        );
      case 'or':
        return OrExpression.reconstitute(
          document.operands!.map((operand) =>
            FilterDocumentMapper.toDomainExpression(operand),
          ),
        );
    }
  }

  private static toPersistenceCriterion(
    criterion: FilterCriterion,
  ): FilterCriterionDocumentClass {
    return {
      attribute: {
        name: criterion.attribute.name,
        businessObject: criterion.attribute.businessObject,
      },
      values: [...criterion.values],
    };
  }
}
