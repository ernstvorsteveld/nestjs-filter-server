export class FilterAttribute {
  readonly name: string;
  readonly businessObject: string;

  private constructor(props: { name: string; businessObject: string }) {
    this.name = props.name;
    this.businessObject = props.businessObject;
  }

  static create(props: { name: string; businessObject: string }): FilterAttribute {
    return new FilterAttribute(props);
  }

  static reconstitute(props: { name: string; businessObject: string }): FilterAttribute {
    return new FilterAttribute(props);
  }
}
