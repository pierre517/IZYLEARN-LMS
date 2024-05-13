import { environment } from '@izylearn/backend/shared'
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
} from '@nestjs/common'
import { Request } from 'express'
import { Observable } from 'rxjs'
@Injectable()
export class AuthClientGuard implements CanActivate {
  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    Logger.warn(environment.authBaseURL, ' auth env : ')
    const request = context.switchToHttp().getRequest() as Request
    if (request.headers.origin === environment.authBaseURL) return true
    else return false
  }
}
