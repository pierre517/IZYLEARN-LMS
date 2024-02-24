import { Controller, Get, HttpStatus, Req, Res } from '@nestjs/common'
import { Request, Response } from 'express'
import { FeaturesRepositoryService } from './features-repository.service'

@Controller('features')
export class FeaturesController {
  constructor(
    private readonly featuresRepositoryService: FeaturesRepositoryService
  ) {}
  @Get('')
  async getFeatures(@Req() req: Request, @Res() res: Response) {
    const features = this.featuresRepositoryService.findFeature()
    if (features) res.status(HttpStatus.OK).json(await features)
    else res.status(HttpStatus.NOT_FOUND).json({})
  }
}
