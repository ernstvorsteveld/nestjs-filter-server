import { FilterCriterion } from './filter-criterion';

export class CriterionExpression {
  readonly type = 'criterion' as const;
  readonly criterion: FilterCriterion;

  private constructor(criterion: FilterCriterion) {
    this.criterion = criterion;
  }

  static create(criterion: FilterCriterion): CriterionExpression {
    return new CriterionExpression(criterion);
  }

  static reconstitute(criterion: FilterCriterion): CriterionExpression {
    return new CriterionExpression(criterion);
  }
}

export class AndExpression {
  readonly type = 'and' as const;
  readonly operands: readonly FilterExpression[];

  private constructor(operands: FilterExpression[]) {
    this.operands = [...operands];
  }

  static create(operands: FilterExpression[]): AndExpression {
    return new AndExpression(operands);
  }

  static reconstitute(operands: FilterExpression[]): AndExpression {
    return new AndExpression(operands);
  }
}

export class OrExpression {
  readonly type = 'or' as const;
  readonly operands: readonly FilterExpression[];

  private constructor(operands: FilterExpression[]) {
    this.operands = [...operands];
  }

  static create(operands: FilterExpression[]): OrExpression {
    return new OrExpression(operands);
  }

  static reconstitute(operands: FilterExpression[]): OrExpression {
    return new OrExpression(operands);
  }
}

export type FilterExpression =
  | CriterionExpression
  | AndExpression
  | OrExpression;
