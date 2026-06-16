import { FilterExpression } from '../value-objects/filter-expression';
import { EMPTY_FILTER_ID, FilterId } from '../value-objects/filter-id';

export interface FilterProps {
  id: FilterId;
  expression: FilterExpression;
  createdAt: Date;
}

export class Filter {
  readonly id: FilterId;
  readonly expression: FilterExpression;
  readonly createdAt: Date;

  private constructor(props: FilterProps) {
    this.id = props.id;
    this.expression = props.expression;
    this.createdAt = props.createdAt;
  }

  static create(props: { expression: FilterExpression }): Filter {
    return new Filter({
      id: EMPTY_FILTER_ID,
      expression: props.expression,
      createdAt: new Date(),
    });
  }

  static reconstitute(props: FilterProps): Filter {
    return new Filter(props);
  }

  withUpdates(props: { expression?: FilterExpression }): Filter {
    return Filter.reconstitute({
      id: this.id,
      expression: props.expression ?? this.expression,
      createdAt: this.createdAt,
    });
  }
}
