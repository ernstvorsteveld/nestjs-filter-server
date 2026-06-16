import { FilterExpressionCommand } from './filter-expression.command';

export interface UpdateFilterCommand {
  id: string;
  expression?: FilterExpressionCommand;
}
