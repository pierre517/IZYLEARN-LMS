import { HttpClient, HttpErrorResponse } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router'
import { APP_CONFIG } from '@app/config'
import { catchError, map, Observable, of } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AvailableGuard  {
  private appConfig = inject<any>(APP_CONFIG)
  private http = inject(HttpClient)
  private router = inject(Router)
  private AUTH_SERVICE = this.appConfig.apiAuthBaseURL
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
