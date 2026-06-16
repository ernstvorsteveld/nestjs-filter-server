import { FilterCriterionCommand } from './filter-criterion.command';

export type CriterionExpressionCommand = {
  type: 'criterion';
  criterion: FilterCriterionCommand;
};

export type AndExpressionCommand = {
  type: 'and';
  operands: FilterExpressionCommand[];
};

export type OrExpressionCommand = {
  type: 'or';
  operands: FilterExpressionCommand[];
};

export type FilterExpressionCommand =
  | CriterionExpressionCommand
  | AndExpressionCommand
  | OrExpressionCommand;
