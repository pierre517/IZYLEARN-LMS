import { HttpStatus, Injectable, NestMiddleware } from '@nestjs/common'
import { NextFunction, Request, Response } from 'express'
import { AppService } from './app.service'
import { AuthClientAccountsService } from './auth-client-accounts/auth-client-accounts.service'
@Injectable()
export class IsAppFirstTimeMiddleware implements NestMiddleware {
  constructor(
    private service: AppService,
    private http: AuthClientAccountsService
  ) {}
  use(req: Request, res: Response, next: NextFunction) {
    this.http
      .isInitialAccountExists()
      .then((result) => {
        if (result) next()
        else
          res.status(HttpStatus.PRECONDITION_REQUIRED).json({
            message: 'firstlaunchinitrequired',
            redirectTo: '/firstLaunch',
          })
      })
      .catch(() => {
        res.status(HttpStatus.BAD_REQUEST).json({
          message: 'firstlaunchinitrequired',
          redirectTo: '/firstLaunch',
        })
      })
  }
}
