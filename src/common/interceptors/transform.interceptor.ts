import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IApiResponse } from '../interfaces/api-response.interface';
import { SUCCESS_MESSAGES } from '../constants/success-messages.constant';

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, IApiResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<IApiResponse<T>> {
    return next.handle().pipe(
      map((response) => {
        const { message, ...rest } = response ?? {};
        const hasData = Object.keys(rest).length > 0;
        return {
          success: true,
          message: message ?? SUCCESS_MESSAGES.GENERIC.OK,
          ...(hasData && { data: rest }),
        };
      }),
    );
  }
}