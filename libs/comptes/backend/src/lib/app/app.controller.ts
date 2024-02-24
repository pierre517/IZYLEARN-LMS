import { ApiAuthConfigService } from '@izylearn/backend/api-auth'
import { Controller, Get, Res } from '@nestjs/common'
import { Response } from 'express'

@Controller('infos')
// @UseGuards(AuthorizationGuard)
export class AppController {
  @Get()
  getData() {
    return [
      {
        designation: 'accounts',
        method: 'GET',
        url: '/accounts',
      },
      {
        designation: 'profiles',
        method: 'GET',
        url: '/profiles',
      },
      {
        designation: 'features',
        method: 'GET',
        url: '/features',
      },
      {
        designation: 'configuration',
        method: 'GET',
        url: '/configuration',
      },
    ]
  }

  @Get('configuration')
  getConfig(@Res() res: Response) {
    res.json(ApiAuthConfigService.json())
  }

  // /**
  //  * @description DONE
  //  * @param req
  //  * @param res
  //  */
  // @Get('accounts')
  // getAccounts(@Req() req: Request, @Res() res: Response) {
  //   this.appService
  //     .findAccount()
  //     .then((accounts) => {
  //       res.status(HttpStatus.OK).json(accounts)
  //     })
  //     .catch((e: PersistenceException) => {
  //       res.status(HttpStatus.OK).json(e.message)
  //     })
  // }

  // /**
  //  * @description DONE
  //  * @param uuid
  //  * @param req
  //  * @param res
  //  */
  // @Get('accounts/:uuid')
  // getAccount(
  //   @Param('uuid') uuid: string,
  //   @Req() req: Request,
  //   @Res() res: Response
  // ) {
  //   this.appService
  //     .findAccount(uuid)
  //     .then((account) => res.status(HttpStatus.OK).json(account))
  //     .catch((e: PersistenceException) => {
  //       res.status(HttpStatus.OK).json(e.message)
  //     })
  // }

  // /**
  //  * @description DONE
  //  * @param account
  //  * @param res
  //  */
  // @Post('accounts')
  // createOrUpdateAccount(@Body() account: Account, @Res() res: Response) {
  //   this.appService.createOrUpdateAccount(account).then((account: Account) => {
  //     res.status(HttpStatus.CREATED).json(account)
  //   })
  // }

  // /**
  //  * @description DONE
  //  * @param uuids
  //  * @param res
  //  */
  // @Delete('accounts')
  // deleteAccount(
  //   @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
  //   uuids: string[],
  //   @Res() res: Response
  // ) {
  //   const result = this.appService.deleteAccounts(uuids)

  //   this.client
  //     .removeAccounts(result.removed)
  //     .then((r) => {
  //       if (result.notRemoved.length === 0) res.status(HttpStatus.OK).json(true)
  //       else res.status(HttpStatus.PARTIAL_CONTENT).json(result.notRemoved)
  //     })
  //     .catch(() => {
  //       res.status(HttpStatus.NOT_FOUND).send()
  //     })
  // }

  // /**
  //  * @description DONE
  //  */
  // @Put('accounts/:uuid/profiles')
  // setProfiles(
  //   @Param('uuid') uuid: string,
  //   @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
  //   uuids: string[]
  // ) {
  //   this.appService.setProfiles(uuid, uuids)
  // }

  // /**
  //  * @description DONE
  //  * @param req
  //  * @param res
  //  */
  // @Get('profiles')
  // getProfiles(@Req() req: Request, @Res() res: Response) {
  //   const profiles = this.appService.findProfile()
  //   if (profiles) res.status(HttpStatus.OK).json(profiles)
  //   else res.status(HttpStatus.NOT_FOUND).json({})
  // }

  // /**
  //  * @description DONE
  //  * @param profile
  //  * @param res
  //  */
  // @Post('profiles')
  // createProfile(@Body() profile: Profile, @Res() res: Response) {
  //   const result = this.appService.createProfile(profile)
  //   if (result) res.status(HttpStatus.CREATED).json(result)
  //   else res.status(HttpStatus.NO_CONTENT).json({})
  // }

  // /**
  //  * @description DONE
  //  **/

  // @Delete('profiles')
  // deleteProfile(@Query('uuid') uuid: string, @Res() res: Response) {
  //   const result = this.appService.deleteProfile(uuid)
  //   if (result) res.status(HttpStatus.OK).send()
  //   else res.status(HttpStatus.NOT_FOUND).send()
  // }

  // /**
  //  * @description DONE
  //  **/

  // @Put('profiles/:uuid/features')
  // setFeatures(
  //   @Param('uuid') uuid: string,
  //   @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
  //   uuids: string[]
  // ) {
  //   this.appService.setFeatures(uuid, uuids)
  // }

  // /**
  //  * @description DONE
  //  **/

  // @Get('features')
  // getFeatures(@Req() req: Request, @Res() res: Response) {
  //   const features = this.appService.findFeature()
  //   if (features) res.status(HttpStatus.OK).json(features)
  //   else res.status(HttpStatus.NOT_FOUND).json({})
  // }
}
