import { HttpService } from '@nestjs/axios'
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { Request } from 'express'
import { catchError, map, Observable, of } from 'rxjs'
import { ApiAuthConfigService } from './api-auth-config/api-auth-config.service'

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(private http: HttpService) {}
  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    if (this.isAPIlocal(context.switchToHttp().getRequest())) return true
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

  isAPIlocal(request: Request): boolean {
    const origin = request.headers.origin || ''
    if (
      origin.includes('localhost') ||
      origin.includes('127.0.0.1') ||
      origin.includes(ApiAuthConfigService.webURL)
    )
      return true
    return false
  }
}
