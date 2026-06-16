export interface FilterAttributeResponseDto {
  name: string;
  businessObject: string;
}

export interface FilterCriterionResponseDto {
  attribute: FilterAttributeResponseDto;
  values: string[];
}

export type CriterionExpressionResponseDto = {
  type: 'criterion';
  criterion: FilterCriterionResponseDto;
};

export type AndExpressionResponseDto = {
  type: 'and';
  operands: FilterExpressionResponseDto[];
};

export type OrExpressionResponseDto = {
  type: 'or';
  operands: FilterExpressionResponseDto[];
};

export type FilterExpressionResponseDto =
  | CriterionExpressionResponseDto
  | AndExpressionResponseDto
  | OrExpressionResponseDto;

export interface FilterResponseDto {
  id: string;
  expression: FilterExpressionResponseDto;
  createdAt: string;
}
