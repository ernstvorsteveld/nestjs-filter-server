import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseFilters,
} from '@nestjs/common';
import { CreateFilterUseCase } from '../../../domain/use-cases/create-filter.use-case';
import { FindAllFiltersUseCase } from '../../../domain/use-cases/find-all-filters.use-case';
import { FindFilterByIdUseCase } from '../../../domain/use-cases/find-filter-by-id.use-case';
import { UpdateFilterUseCase } from '../../../domain/use-cases/update-filter.use-case';
import { DeleteFilterUseCase } from '../../../domain/use-cases/delete-filter.use-case';
import { CreateFilterDto } from './dto/create-filter.dto';
import { UpdateFilterDto } from './dto/update-filter.dto';
import { FilterHttpMapper } from './mappers/filter-http.mapper';
import { FilterNotFoundExceptionFilter } from './filters/filter-not-found.exception-filter';

@Controller('filter')
@UseFilters(FilterNotFoundExceptionFilter)
export class FilterController {
  constructor(
    private readonly createFilterUseCase: CreateFilterUseCase,
    private readonly findAllFiltersUseCase: FindAllFiltersUseCase,
    private readonly findFilterByIdUseCase: FindFilterByIdUseCase,
    private readonly updateFilterUseCase: UpdateFilterUseCase,
    private readonly deleteFilterUseCase: DeleteFilterUseCase,
  ) {}

  @Post()
  async create(@Body() createFilterDto: CreateFilterDto) {
    const filter = await this.createFilterUseCase.execute(
      FilterHttpMapper.toCreateCommand(createFilterDto),
    );
    return FilterHttpMapper.toResponse(filter);
  }

  @Get()
  async findAll() {
    const filters = await this.findAllFiltersUseCase.execute();
    return FilterHttpMapper.toResponseList(filters);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const filter = await this.findFilterByIdUseCase.execute(id);
    return FilterHttpMapper.toResponse(filter);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateFilterDto: UpdateFilterDto) {
    const filter = await this.updateFilterUseCase.execute(
      FilterHttpMapper.toUpdateCommand(id, updateFilterDto),
    );
    return FilterHttpMapper.toResponse(filter);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.deleteFilterUseCase.execute(
      FilterHttpMapper.toDeleteCommand(id),
    );
  }
}
