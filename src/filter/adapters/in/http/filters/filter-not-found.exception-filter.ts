import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { FilterNotFoundError } from '../../../../domain/errors/filter-not-found.error';

@Catch(FilterNotFoundError)
export class FilterNotFoundExceptionFilter implements ExceptionFilter {
  catch(exception: FilterNotFoundError, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    response.status(HttpStatus.NOT_FOUND).json({
      statusCode: HttpStatus.NOT_FOUND,
      message: exception.message,
    });
  }
}
