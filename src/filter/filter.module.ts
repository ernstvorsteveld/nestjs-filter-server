import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FilterController } from './adapters/in/http/filter.controller';
import { CreateFilterUseCase } from './domain/use-cases/create-filter.use-case';
import { FindAllFiltersUseCase } from './domain/use-cases/find-all-filters.use-case';
import { FindFilterByIdUseCase } from './domain/use-cases/find-filter-by-id.use-case';
import { UpdateFilterUseCase } from './domain/use-cases/update-filter.use-case';
import { DeleteFilterUseCase } from './domain/use-cases/delete-filter.use-case';
import { MongoFilterRepository } from './adapters/out/persistence/mongodb/mongo-filter.repository';
import {
  FilterDocumentClass,
  FilterSchema,
} from './adapters/out/persistence/mongodb/filter.schema';
import { FILTER_REPOSITORY } from './filter.tokens';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FilterDocumentClass.name, schema: FilterSchema },
    ]),
  ],
  controllers: [FilterController],
  providers: [
    CreateFilterUseCase,
    FindAllFiltersUseCase,
    FindFilterByIdUseCase,
    UpdateFilterUseCase,
    DeleteFilterUseCase,
    {
      provide: FILTER_REPOSITORY,
      useClass: MongoFilterRepository,
    },
  ],
})
export class FilterModule {}
