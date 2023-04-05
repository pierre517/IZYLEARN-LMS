import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
} from '@nestjs/common'
import { Request } from 'express'
import { Observable } from 'rxjs'
import { environment } from '../environments/environment'
@Injectable()
export class AuthClientGuard implements CanActivate {
  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest() as Request
    Logger.log(request.headers.origin, environment.authBaseURL)
    if (request.headers.origin === environment.authBaseURL) return true
    else return false
  }
}
