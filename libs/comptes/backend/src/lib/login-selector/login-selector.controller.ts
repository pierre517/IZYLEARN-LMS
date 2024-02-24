import { Controller, Get, Query, Res } from '@nestjs/common'
import { Response } from 'express'
import { AppService } from '../app/app.service'

@Controller('login-selector')
export class LoginSelectorController {
  constructor(private app: AppService) {}

  @Get()
  getProfiles(@Query('username') username: string, @Res() res: Response) {
    // res.json(this.app.findAccountProfilesByUsername(username))
    res.json([])
  }
}
