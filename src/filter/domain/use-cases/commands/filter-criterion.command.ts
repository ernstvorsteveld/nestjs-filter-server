export interface FilterAttributeCommand {
  name: string;
  businessObject: string;
}

export interface FilterCriterionCommand {
  attribute: FilterAttributeCommand;
  values: string[];
}
