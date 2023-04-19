import {
  ApiAuthConfigService,
  AuthorizationGuard,
} from '@izylearn/backend/api-auth'
import { TrainingModule } from '@izylearn/shared/models'
import {
  Body,
  Controller,
  Get,
  Logger,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common'
import { Request, Response } from 'express'
import { TrainingModuleRepositoryService } from '../training-module-repository/training-module-repository.service'
@Controller('training-modules')
@UseGuards(AuthorizationGuard)
export class ApiTrainingModuleController {
  constructor(private repo: TrainingModuleRepositoryService) {
    Logger.warn(ApiAuthConfigService.url, 'module de formation controleur')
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
    this.repo.createOrUpdate(trainingModule)

    res.json(trainingModule)
  }
}
