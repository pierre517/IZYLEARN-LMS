import { Profile } from '@izylearn/shared/models'
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  ParseArrayPipe,
  Post,
  Put,
  Query,
  Req,
  Res,
} from '@nestjs/common'
import { Request, Response } from 'express'
import { DispatchService } from './dispatch.service'
import { ProfilesRepositoryService } from './profiles-repository.service'

@Controller('profiles')
export class ProfilesController {
  constructor(
    private readonly profileRepositoryService: ProfilesRepositoryService,
    private readonly dispatcher: DispatchService
  ) {}

  /**
   * @description DONE
   * @param req
   * @param res
   * @returns tous les profils
   */
  @Get('')
  async getProfiles(@Req() req: Request, @Res() res: Response) {
    res.json(await this.profileRepositoryService.findProfile())
  }

  /**
   * @description DONE
   **/
  @Post('')
  async createProfile(@Body() profile: Profile, @Res() res: Response) {
    const result = await this.profileRepositoryService.createProfile(profile)
    if (result) res.status(HttpStatus.CREATED).json(result)
  }

  /**
   * @description DONE
   **/
  @Delete('')
  async deleteProfile(@Query('uuid') uuid: string, @Res() res: Response) {
    const result = await this.profileRepositoryService.deleteProfile(uuid)
    if (result) res.status(HttpStatus.OK).send()
    else res.status(HttpStatus.NOT_FOUND).send()
  }

  /**
   * @description DONE
   **/
  @Put(':uuid/features')
  async setFeatures(
    @Param('uuid') uuid: string,
    @Query('uuids', new ParseArrayPipe({ items: String, separator: ',' }))
    uuids: string[],
    @Res() res: Response
  ) {
    const result = await this.profileRepositoryService.setFeatures(uuid, uuids)
    this.dispatcher.dispatchProfile(uuid)
    res.json(result)
  }
}
