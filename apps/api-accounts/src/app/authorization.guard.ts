import { HttpService } from '@nestjs/axios'
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
} from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { Request } from 'express'
import { Observable, catchError, map, of } from 'rxjs'
import { environment } from '../environments/environment'

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(private http: HttpService) {}

  canActivate(context: ExecutionContext): Observable<boolean> {
    return this.http
      .get(environment.guardAuthBaseUrl + 'check', {
        headers: {
          Authorization:
            (context.switchToHttp().getRequest() as Request).headers
              .authorization || '',
        },
      })
      .pipe(
        catchError((result: AxiosResponse) => {
          Logger.warn(result.status, Object.prototype.toString())
          if (result.status === 401) return of(false)
          if (result.status === 403) return of(false)
          return of(result)
        }),
        map((res: AxiosResponse) => {
          if (res.status === 200) return true
          return false
        })
      )
  }
}
