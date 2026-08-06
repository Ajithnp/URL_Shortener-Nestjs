import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IApiResponse } from '../interfaces/api-response.interface';
import { SUCCESS_MESSAGES } from '../constants/success-messages.constant';

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  T,
  IApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<IApiResponse<T>> {
    return next.handle().pipe(
      map((response: Record<string, unknown> | null | undefined) => {
        const message =
          typeof response?.message === 'string' ? response.message : undefined;
        const rest = { ...response };
        delete rest.message;
        const hasData = Object.keys(rest).length > 0;
        return {
          success: true,
          message: message ?? SUCCESS_MESSAGES.GENERIC.OK,
          ...(hasData && { data: rest as T }),
        };
      }),
    );
  }
}
