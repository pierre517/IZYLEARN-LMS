import { AbstractUser } from '@izylearn/shared/models'
import {
  Controller,
  Delete,
  HttpStatus,
  ParseArrayPipe,
  Query,
} from '@nestjs/common'

import { Body, Post, Res } from '@nestjs/common'
import { Response } from 'express'
import { UsersRepositoryService } from '../../lib/users-repository.service'
@Controller()
export class AccountsController {
  constructor(private readonly usersService: UsersRepositoryService) {}
  @Post('user')
  async activateUser(
    @Body()
    user: AbstractUser,
    @Res()
    res: Response
  ) {
    const result = await this.usersService.createUser(user)
    if (result) res.status(HttpStatus.CREATED).json(true)
    else res.status(HttpStatus.NOT_MODIFIED).json(false)
  }

  @Delete('users')
  async deleteUsers(
    @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
    uuids: string[],
    @Res()
    res: Response
  ) {
    await this.usersService.removeUsers(uuids)
    res.status(HttpStatus.ACCEPTED).json(true)
  }
}
