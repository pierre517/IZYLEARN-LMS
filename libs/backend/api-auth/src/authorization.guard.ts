import { HttpService } from '@nestjs/axios'
import { CanActivate, ExecutionContext, Injectable, Logger } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { Request } from 'express'
import { env } from 'process'
import { Observable, catchError, map, of } from 'rxjs'
import { ApiAuthConfigService } from './api-auth-config/api-auth-config.service'

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(private http: HttpService) {}
  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    Logger.warn((context.switchToHttp().getRequest() as Request).headers.origin, "header.origin")
    if ((context.switchToHttp().getRequest() as Request).headers.origin === env.webURL) {
      return true
    }
    else {

      return this.http
        .get(ApiAuthConfigService.url + 'check', {
          headers: {
            Authorization:
              (context.switchToHttp().getRequest() as Request).headers
                .authorization || '',
          },
        })
        .pipe(
          catchError((result: AxiosResponse) => {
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
}
