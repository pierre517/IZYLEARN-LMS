import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpParams,
  HttpRequest,
} from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import { APP_CONFIG } from '@app/config'
import { AbstractReviewable, isReviewable } from '@izylearn/shared/models'
import { Observable } from 'rxjs'

@Injectable()
export class ReviewInterceptor implements HttpInterceptor {
  constructor(@Inject(APP_CONFIG) private appConfig: any) {}
  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    if (
      request.method === ('POST' || 'PUT' || 'DELETE' || 'PATCH') &&
      request.body !== undefined &&
      isReviewable(request.body as AbstractReviewable<any>)
    ) {
      const newRequest = request.clone({
        url: this.appConfig.apiReviewingBaseURL + 'review',
        params: new HttpParams({
          fromObject: {
            follow: request.url,
          },
        }),
      })
      console.log(newRequest)
      return next.handle(newRequest)
    }

    return next.handle(request)
  }
}
