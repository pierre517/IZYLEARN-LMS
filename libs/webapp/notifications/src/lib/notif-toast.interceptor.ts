import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http'
import { Injectable } from '@angular/core'
import { ActivatedRoute, UrlSegment } from '@angular/router'
import { NbToastrService } from '@nebular/theme'
import { Observable, catchError, map, of } from 'rxjs'
import { BackendMessage, isBackendMessage } from './models'

@Injectable()
export class NotifToastInterceptor implements HttpInterceptor {
  constructor(private toastr: NbToastrService, private router: ActivatedRoute) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    console.log(this.router.snapshot.url)
    if( this.router.snapshot.url.includes( new UrlSegment('register-candidacy',{}) ) ){
      return next.handle(request)
    }
    return next.handle(request).pipe(
      catchError((err) => {
        console.log(err)

        this.toastr.danger('une erreur est survenue')
        return of(err)
      }),
      map((event) => {
        if (event instanceof HttpResponse) {
          const resp = event as HttpResponse<any>
          if (isBackendMessage(resp.body) && resp.body.notified) {
            this.show(resp.body)
          }
        }
        return event
      })
    )
  }

  show(notification: BackendMessage) {
    switch (notification.state) {
      case 'SUCCESS':
        this.toastr.success(notification.message)
        break
      case 'INFO':
        this.toastr.info(notification.message)
        break
      case 'ERROR':
        this.toastr.danger(notification.message)
        break
      case 'WARNING':
        this.toastr.warning(notification.message)
        break
    }
  }

  // showAccounts(request: HttpRequest<any>, response?: HttpResponse<any>) {
  //   if (request.method === 'POST') {
  //     if (response && response.status === 201) {
  //       const operation =
  //         (request.body as Account).uuid === '' ? ' créé ' : ' mis à jour '
  //       this.toastr.success(
  //         'le compte utilisateur ' +
  //           (request.body as Account).username +
  //           ' a été ' +
  //           operation +
  //           ' avec succès'
  //       )
  //     } else
  //       this.toastr.danger(
  //         'le compte utilisateur ' +
  //           (request.body as Account).username +
  //           " n'a pas pu être créé "
  //       )
  //   }

  //   if (request.method === 'DELETE' && response && response.status === 200)
  //     this.toastr.success(
  //       'Les comptes utilisateurs selectionnés ont bien été supprimés'
  //     )
  // }
  // showProfiles(request: HttpRequest<any>, response?: HttpResponse<any>) {
  //   if (request.method === 'POST') {
  //     if (response && response.status === 201) {
  //       this.toastr.success(
  //         'le profile ' +
  //           (request.body as Profile).designation +
  //           ' a été créé avec succès'
  //       )
  //     } else
  //       this.toastr.danger(
  //         'le profile ' +
  //           (request.body as Profile).designation +
  //           " n'a pas pu être créé "
  //       )
  //   }

  //   if (request.method === 'DELETE' && response && response.status === 200)
  //     this.toastr.success('Les profil séléctionné a bien été supprimé')
  // }
}
