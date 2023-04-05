import { Injectable } from '@angular/core'
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router'
import { Observable } from 'rxjs'
import { AuthStateService } from './auth-state.service'

@Injectable({
  providedIn: 'root',
})
export class PagesAccountLoggedGuard implements CanActivate {
  constructor(private s_auth: AuthStateService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (localStorage.getItem('logged_user') && localStorage.getItem('jwt')) {
      console.log('ok')

      return true
    } else {
      console.log('nok')

      this.router.navigateByUrl('/login')
      return false
    }
  }
}
