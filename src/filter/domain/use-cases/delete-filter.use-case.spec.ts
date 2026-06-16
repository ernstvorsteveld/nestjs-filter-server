import { Test, TestingModule } from '@nestjs/testing';
import { createFilterId } from '../value-objects/filter-id';
import { FilterNotFoundError } from '../errors/filter-not-found.error';
import { FilterRepositoryPort } from '../../ports/out/filter-repository.port';
import { FILTER_REPOSITORY } from '../../filter.tokens';
import { DeleteFilterUseCase } from './delete-filter.use-case';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');

describe('DeleteFilterUseCase', () => {
  let useCase: DeleteFilterUseCase;
  let repository: jest.Mocked<FilterRepositoryPort>;

  beforeEach(async () => {
    repository = {
      save: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DeleteFilterUseCase,
        {
          provide: FILTER_REPOSITORY,
          useValue: repository,
        },
      ],
    }).compile();

    useCase = module.get(DeleteFilterUseCase);
  });

  it('deletes an existing filter through the repository port', async () => {
    repository.delete.mockResolvedValue(true);

    await useCase.execute({ id: '550e8400-e29b-41d4-a716-446655440000' });

    expect(repository.delete).toHaveBeenCalledWith(filterId);
  });

  it('throws FilterNotFoundError when the filter does not exist', async () => {
    repository.delete.mockResolvedValue(false);

    await expect(
      useCase.execute({ id: '550e8400-e29b-41d4-a716-446655440099' }),
    ).rejects.toThrow(FilterNotFoundError);
  });
});
