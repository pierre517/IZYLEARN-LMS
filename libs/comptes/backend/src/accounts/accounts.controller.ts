import { Account, isAccount } from '@izylearn/shared/models'
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  ParseArrayPipe,
  Patch,
  Post,
  Put,
  Query,
  Req,
  Res,
} from '@nestjs/common'
import { Request, Response } from 'express'
import { AuthClientService } from '../auth/auth-client/auth-client.service'
import { AccountsRepositoryService } from './accounts-repository.service'

@Controller('accounts')
export class AccountsController {
  constructor(
    private readonly accountRepository: AccountsRepositoryService,
    private readonly authClient: AuthClientService
  ) {}
  /**
   * @description DONE
   * @param req
   * @param res
   */
  @Get()
  async getAccounts(@Req() req: Request, @Res() res: Response) {
    res.json(await this.accountRepository.findAccount())
  }

  /**
   * @description DONE
   * @param uuid
   * @param req
   * @param res
   */
  @Get(':uuid')
  async getAccount(
    @Param('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    res.json(await this.accountRepository.findAccount(uuid))
  }

  /**
   * @description DONE
   * @param account
   * @param res
   */
  @Post()
  async createAccount(@Body() account: Account, @Res() res: Response) {
    await this.accountRepository.createAccount(account)
    await this.authClient.sendAccount(account)
    res.status(HttpStatus.CREATED).json(account)
  }

  @Patch()
  async updateAccount(@Body() account: Account, @Res() res: Response) {
    if (await this.accountRepository.findAccount(account.uuid)) {
      await this.accountRepository.updateAccount(account)
      res.status(HttpStatus.CREATED).json(account)
    } else {
      res.status(HttpStatus.BAD_REQUEST).json(account)
    }
  }

  /**
   * La suppression du compte necessite d'envoyer les utilisateurs a supprimer sur AUTH
   * @param uuids
   * @param res
   */
  @Delete()
  async deleteAccount(
    @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
    uuids: string[],
    @Res() res: Response
  ) {
    const accounts = await this.accountRepository.deleteAccounts(uuids)

    await this.authClient.removeAccounts(accounts.removed)

    res.json(accounts)
  }

  /**
   *
   * @param uuid
   * @param uuids
   */
  @Put(':uuid/profiles')
  async setProfiles(
    @Param('uuid') uuid: string,
    @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
    uuids: string[],
    @Res() res: Response
  ) {
    const profiles = await this.accountRepository.setProfiles(uuid, uuids)
    res.json(profiles)
  }

  /**
   *
   * @param uuid
   * @param uuids
   */
  @Get(':uuid/profiles')
  async getProfiles(@Param('uuid') uuid: string, @Res() res: Response) {
    const account = await this.accountRepository.findAccount(uuid)
    if (isAccount(account)) {
      res.json(account.profiles)
    } else {
      res.status(HttpStatus.BAD_REQUEST).json({})
    }
  }
}
