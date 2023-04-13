import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Account, Profile, isAccount, isProfile } from '@izylearn/shared/models'
import { NbToastrService } from '@nebular/theme'
import { Observable, catchError, map, of } from 'rxjs'

@Injectable()
export class NotifToastInterceptor implements HttpInterceptor {
  constructor(private toastr: NbToastrService) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((err) => {
        this.show(request)
        return of(err)
      }),
      map((event) => {
        if (event instanceof HttpResponse) {
          const resp = event as HttpResponse<any>
          this.show(request, resp)
        }
        return event
      })
    )
  }

  show(request: HttpRequest<any>, response?: HttpResponse<any>) {
    if (
      (request.body && isAccount(request.body)) ||
      (request.method === 'DELETE' && request.url.includes('accounts'))
    ) {
      this.showAccounts(request, response)
    }
    if (
      (request.body && isProfile(request.body)) ||
      (request.method === 'DELETE' && request.url.includes('profiles'))
    ) {
      this.showProfiles(request, response)
    }
  }

  showAccounts(request: HttpRequest<any>, response?: HttpResponse<any>) {
    if (request.method === 'POST') {
      if (response && response.status === 201) {
        const operation =
          (request.body as Account).uuid === '' ? ' créé ' : ' mis à jour '
        this.toastr.success(
          'le compte utilisateur ' +
            (request.body as Account).username +
            ' a été ' +
            operation +
            ' avec succès'
        )
      } else
        this.toastr.danger(
          'le compte utilisateur ' +
            (request.body as Account).username +
            " n'a pas pu être créé "
        )
    }

    if (request.method === 'DELETE' && response && response.status === 200)
      this.toastr.success(
        'Les comptes utilisateurs selectionnés ont bien été supprimés'
      )
  }
  showProfiles(request: HttpRequest<any>, response?: HttpResponse<any>) {
    if (request.method === 'POST') {
      if (response && response.status === 201) {
        this.toastr.success(
          'le profile ' +
            (request.body as Profile).designation +
            ' a été créé avec succès'
        )
      } else
        this.toastr.danger(
          'le profile ' +
            (request.body as Profile).designation +
            " n'a pas pu être créé "
        )
    }

    if (request.method === 'DELETE' && response && response.status === 200)
      this.toastr.success('Les profil séléctionné a bien été supprimé')
  }
}
