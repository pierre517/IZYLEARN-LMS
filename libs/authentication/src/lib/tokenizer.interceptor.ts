import {
  HttpEvent,
  HttpHandler,
  HttpHeaders,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'

@Injectable()
export class TokenizerInterceptor implements HttpInterceptor {
  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    console.log('interceptor')

    const jwt = localStorage.getItem('jwt')
    if (jwt) {
      const headers = new HttpHeaders({
        Authorization: 'bearer ' + jwt,
      })
      return next.handle(request.clone({ headers }))
    } else {
      return next.handle(request)
    }
  }
}
