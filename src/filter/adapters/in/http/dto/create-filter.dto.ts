export class FilterAttributeDto {
  name: string;
  businessObject: string;
}

export class FilterCriterionDto {
  attribute: FilterAttributeDto;
  values: string[];
}

export type CriterionExpressionDto = {
  type: 'criterion';
  criterion: FilterCriterionDto;
};

export type AndExpressionDto = {
  type: 'and';
  operands: FilterExpressionDto[];
};

export type OrExpressionDto = {
  type: 'or';
  operands: FilterExpressionDto[];
};

export type FilterExpressionDto =
  | CriterionExpressionDto
  | AndExpressionDto
  | OrExpressionDto;

export class CreateFilterDto {
  expression: FilterExpressionDto;
}
