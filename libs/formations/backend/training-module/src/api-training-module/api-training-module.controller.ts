import {
  AuthorizationGuard
} from '@izylearn/backend/api-auth'
import { TrainingModule } from '@izylearn/shared/models'

import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Query,
  Req,
  Res,
  UseGuards
} from '@nestjs/common'
import { Request, Response } from 'express'
import { TrainingModuleRepositoryService } from '../training-module-repository/training-module-repository.service'
@Controller('training-modules')
@UseGuards(AuthorizationGuard)
export class ApiTrainingModuleController {
  constructor(private repo: TrainingModuleRepositoryService) {
  }
  @Get()
  get(@Req() req: Request, @Res() res: Response) {
    res.json(this.repo.trainingModules)
  }

  @Post()
  createTrainingModule(
    @Body() trainingModule: TrainingModule,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const message = this.repo.createOrUpdate(trainingModule)

    res.status(message.status).json(message)
  }

  @Delete()
  removeTrainingModule(
    @Query('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const message = this.repo.remove(uuid)
    res.status(message.status).json(message)
  }

  /*** Route utilisé par le site web */
  @Get('trainings')
  getTrainings(@Req() req: Request, @Res() res: Response){
    res.json(this.repo.trainings)
  }



}
