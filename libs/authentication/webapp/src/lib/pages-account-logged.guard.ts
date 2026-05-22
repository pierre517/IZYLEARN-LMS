import { Injectable, inject } from '@angular/core'
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router'
import { Observable } from 'rxjs'
import { AuthStateService } from './auth-state.service'

@Injectable({
  providedIn: 'root',
})
export class PagesAccountLoggedGuard  {
  private s_auth = inject(AuthStateService)
  private router = inject(Router)

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (localStorage.getItem('logged_user') && localStorage.getItem('jwt')) {
      return true
    } else {
      this.router.navigateByUrl('/login')
      return false
    }
  }
}
