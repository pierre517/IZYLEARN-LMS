import { Injectable, NestMiddleware } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt/dist/jwt.service'
import { NextFunction, Request, Response } from 'express'
import { environment } from '../lib/environments/environment'

@Injectable()
export class PasswordMiddleware implements NestMiddleware {
  constructor(private readonly jwt: JwtService) {}
  use(req: Request, res: Response, next: NextFunction) {
    try {
      this.jwt.verify(req.headers.authorization.split(' ')[1], {
        secret: environment.tokens.find((t) => t.name === 'PASSWORD').secret,
      })
      next()
    } catch (e) {
      res.status(403).json({})
    }
  }
}
