import { Filter } from '../../../../domain/entities/filter.entity';
import {
  AndExpression,
  CriterionExpression,
  FilterExpression,
  OrExpression,
} from '../../../../domain/value-objects/filter-expression';
import { CreateFilterCommand } from '../../../../domain/use-cases/commands/create-filter.command';
import { DeleteFilterCommand } from '../../../../domain/use-cases/commands/delete-filter.command';
import { UpdateFilterCommand } from '../../../../domain/use-cases/commands/update-filter.command';
import { FilterExpressionCommand } from '../../../../domain/use-cases/commands/filter-expression.command';
import { CreateFilterDto, FilterExpressionDto } from '../dto/create-filter.dto';
import { UpdateFilterDto } from '../dto/update-filter.dto';
import {
  FilterExpressionResponseDto,
  FilterResponseDto,
} from '../dto/filter-response.dto';

export class FilterHttpMapper {
  static toCreateCommand(dto: CreateFilterDto): CreateFilterCommand {
    return {
      expression: FilterHttpMapper.toExpressionCommand(dto.expression),
    };
  }

  static toUpdateCommand(
    id: string,
    dto: UpdateFilterDto,
  ): UpdateFilterCommand {
    return {
      id,
      expression: dto.expression
        ? FilterHttpMapper.toExpressionCommand(dto.expression)
        : undefined,
    };
  }

  static toDeleteCommand(id: string): DeleteFilterCommand {
    return { id };
  }

  static toResponse(filter: Filter): FilterResponseDto {
    return {
      id: filter.id as string,
      expression: FilterHttpMapper.toExpressionResponse(filter.expression),
      createdAt: filter.createdAt.toISOString(),
    };
  }

  static toResponseList(filters: Filter[]): FilterResponseDto[] {
    return filters.map((filter) => this.toResponse(filter));
  }

  private static toExpressionCommand(
    dto: FilterExpressionDto,
  ): FilterExpressionCommand {
    switch (dto.type) {
      case 'criterion':
        return {
          type: 'criterion',
          criterion: {
            attribute: {
              name: dto.criterion.attribute.name,
              businessObject: dto.criterion.attribute.businessObject,
            },
            values: [...dto.criterion.values],
          },
        };
      case 'and':
        return {
          type: 'and',
          operands: dto.operands.map((operand) =>
            FilterHttpMapper.toExpressionCommand(operand),
          ),
        };
      case 'or':
        return {
          type: 'or',
          operands: dto.operands.map((operand) =>
            FilterHttpMapper.toExpressionCommand(operand),
          ),
        };
    }
  }

  private static toExpressionResponse(
    expression: FilterExpression,
  ): FilterExpressionResponseDto {
    if (expression instanceof CriterionExpression) {
      return {
        type: 'criterion',
        criterion: {
          attribute: {
            name: expression.criterion.attribute.name,
            businessObject: expression.criterion.attribute.businessObject,
          },
          values: [...expression.criterion.values],
        },
      };
    }

    if (expression instanceof AndExpression) {
      return {
        type: 'and',
        operands: expression.operands.map((operand) =>
          FilterHttpMapper.toExpressionResponse(operand),
        ),
      };
    }

    return {
      type: 'or',
      operands: (expression as OrExpression).operands.map((operand) =>
        FilterHttpMapper.toExpressionResponse(operand),
      ),
    };
  }
}
