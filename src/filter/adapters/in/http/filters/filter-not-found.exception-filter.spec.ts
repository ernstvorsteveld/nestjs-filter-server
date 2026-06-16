import { ArgumentsHost, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { createFilterId } from '../../../../domain/value-objects/filter-id';
import { FilterNotFoundError } from '../../../../domain/errors/filter-not-found.error';
import { FilterNotFoundExceptionFilter } from './filter-not-found.exception-filter';

const filterId = createFilterId('550e8400-e29b-41d4-a716-446655440000');

describe('FilterNotFoundExceptionFilter', () => {
  let filter: FilterNotFoundExceptionFilter;
  let response: jest.Mocked<Pick<Response, 'status' | 'json'>>;

  beforeEach(() => {
    filter = new FilterNotFoundExceptionFilter();
    response = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  it('maps FilterNotFoundError to a 404 response', () => {
    const host = {
      switchToHttp: () => ({
        getResponse: () => response,
      }),
    } as ArgumentsHost;

    filter.catch(new FilterNotFoundError(filterId), host);

    expect(response.status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
    expect(response.json).toHaveBeenCalledWith({
      statusCode: HttpStatus.NOT_FOUND,
      message: 'Filter with id 550e8400-e29b-41d4-a716-446655440000 not found',
    });
  });
});
