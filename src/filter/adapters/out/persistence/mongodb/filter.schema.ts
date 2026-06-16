import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';
import { randomUUID } from 'crypto';

@Schema({ _id: false })
export class FilterAttributeDocumentClass {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  businessObject: string;
}

export const FilterAttributeSchema = SchemaFactory.createForClass(
  FilterAttributeDocumentClass,
);

@Schema({ _id: false })
export class FilterCriterionDocumentClass {
  @Prop({ type: FilterAttributeSchema, required: true })
  attribute: FilterAttributeDocumentClass;

  @Prop({ type: [String], required: true })
  values: string[];
}

export const FilterCriterionSchema = SchemaFactory.createForClass(
  FilterCriterionDocumentClass,
);

export interface FilterExpressionDocument {
  type: 'criterion' | 'and' | 'or';
  criterion?: FilterCriterionDocumentClass;
  operands?: FilterExpressionDocument[];
}

export const FilterExpressionSchema = new MongooseSchema<FilterExpressionDocument>(
  {
    type: {
      type: String,
      enum: ['criterion', 'and', 'or'],
      required: true,
    },
    criterion: {
      type: FilterCriterionSchema,
      required: false,
    },
    operands: {
      type: [],
      required: false,
    },
  },
  { _id: false },
);

FilterExpressionSchema.add({
  operands: [FilterExpressionSchema],
});

@Schema({ collection: 'filters', timestamps: { createdAt: true, updatedAt: false } })
export class FilterDocumentClass {
  @Prop({ type: String, default: () => randomUUID() })
  _id: string;

  @Prop({ type: FilterExpressionSchema, required: true })
  expression: FilterExpressionDocument;

  createdAt: Date;
}

export const FilterSchema = SchemaFactory.createForClass(FilterDocumentClass);
export type FilterDocument = HydratedDocument<FilterDocumentClass>;
