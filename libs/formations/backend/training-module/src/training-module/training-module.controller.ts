import { TrainingModule } from '@izylearn/shared/models'

import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Query,
  Req,
  Res,
} from '@nestjs/common'
import { Request, Response } from 'express'
import { TrainingModuleRepositoryService } from '../training-module-repository/training-module-repository.service'

@Controller('training-modules')
// @UseGuards(AuthorizationGuard)
export class ApiTrainingModuleController {
  constructor(private repo: TrainingModuleRepositoryService) {}
  @Get()
  async get(@Req() req: Request, @Res() res: Response) {
    res.json(await this.repo.retrieve())
  }

  @Post()
  async createTrainingModule(
    @Body() trainingModule: TrainingModule,
    @Req() req: Request,
    @Res() res: Response
  ) {
    res.status(200).json(await this.repo.create(trainingModule))
  }

  @Put()
  async updateTrainingModule(
    @Body() trainingModule: TrainingModule,
    @Req() req: Request,
    @Res() res: Response
  ) {
    res.status(200).json(await this.repo.update(trainingModule))
  }

  @Put('undraft')
  async undraftTrainingModule(
    @Body() trainingModule: TrainingModule,
    @Req() req: Request,
    @Res() res: Response
  ) {
    res.status(200).json(await this.repo.undraftTrainingModule(trainingModule))
  }

  @Delete()
  async removeTrainingModule(
    @Query('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    res.status(200).json(await this.repo.remove(uuid))
  }

  /*** Route utilisé par le site web */
  /**
   * @deprecated
   * @param req
   * @param res
   */
  @Get('trainings')
  async getTrainings(@Req() req: Request, @Res() res: Response) {
    res.json(await this.repo.retrieve())
  }
}
