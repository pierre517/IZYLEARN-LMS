import { HttpClient, HttpErrorResponse } from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
} from '@angular/router'
import { APP_CONFIG } from '@app/config'
import { catchError, map, Observable, of } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AvailableGuard implements CanActivate {
  private AUTH_SERVICE = this.appConfig.apiAuthBaseURL
  constructor(
    @Inject(APP_CONFIG) private appConfig: any,
    private http: HttpClient,
    private router: Router
  ) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.http.get(this.AUTH_SERVICE + '/check').pipe(
      catchError((e: HttpErrorResponse) => {
        console.log(e)
        if (e.status === 0) {
          this.router.navigateByUrl('/unavailable')
        }
        return of(false)
      }),
      map((r) => true)
    )
  }
}
