import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Filter } from '../../../../domain/entities/filter.entity';
import { createFilterId, FilterId } from '../../../../domain/value-objects/filter-id';
import { FilterRepositoryPort } from '../../../../ports/out/filter-repository.port';
import { FilterDocumentMapper } from './filter-document.mapper';
import { FilterDocument, FilterDocumentClass } from './filter.schema';

@Injectable()
export class MongoFilterRepository implements FilterRepositoryPort {
  constructor(
    @InjectModel(FilterDocumentClass.name)
    private readonly filterModel: Model<FilterDocument>,
  ) {}

  async save(filter: Filter): Promise<Filter> {
    const id = createFilterId();
    const document = await this.filterModel.create({
      _id: id,
      expression: FilterDocumentMapper.toPersistenceExpression(filter.expression),
    });

    return FilterDocumentMapper.toDomain(document);
  }

  async findAll(): Promise<Filter[]> {
    const documents = await this.filterModel.find().sort({ createdAt: 1 }).exec();
    return documents.map((document) => FilterDocumentMapper.toDomain(document));
  }

  async findById(id: FilterId): Promise<Filter | null> {
    const document = await this.filterModel.findById(id).exec();
    return document ? FilterDocumentMapper.toDomain(document) : null;
  }

  async update(filter: Filter): Promise<Filter> {
    const document = await this.filterModel
      .findByIdAndUpdate(
        filter.id,
        { expression: FilterDocumentMapper.toPersistenceExpression(filter.expression) },
        { new: true },
      )
      .exec();

    if (!document) {
      return filter;
    }

    return FilterDocumentMapper.toDomain(document);
  }

  async delete(id: FilterId): Promise<boolean> {
    const result = await this.filterModel.deleteOne({ _id: id }).exec();
    return result.deletedCount > 0;
  }
}
