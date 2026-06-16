import { FilterAttribute } from './filter-attribute';

export class FilterCriterion {
  readonly attribute: FilterAttribute;
  readonly values: readonly string[];

  private constructor(props: { attribute: FilterAttribute; values: string[] }) {
    this.attribute = props.attribute;
    this.values = [...props.values];
  }

  static create(props: {
    attribute: FilterAttribute;
    values: string[];
  }): FilterCriterion {
    return new FilterCriterion(props);
  }

  static reconstitute(props: {
    attribute: FilterAttribute;
    values: string[];
  }): FilterCriterion {
    return new FilterCriterion(props);
  }
}
