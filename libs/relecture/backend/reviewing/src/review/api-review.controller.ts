import { Reviewable, ReviewComment } from '@izylearn/shared/models'
import { BackendMessage } from '@izylearn/webapp/notifications'
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  Res,
} from '@nestjs/common'
import { Request, Response } from 'express'
import { DataClientService } from '../data-client/data-client.service'
import { NotificationClientService } from '../notification-client/notification-client.service'
import { ReviewableRepositoryService } from '../reviewable-repository/reviewable-repository.service'
@Controller('review')
export class ApiReviewController {
  constructor(
    private repo: ReviewableRepositoryService,
    private dataClient: DataClientService,
    private notifications: NotificationClientService
  ) {}

  @Get()
  getAll(@Req() req: Request, @Res() res: Response) {
    res.json([])
  }

  @Post()
  async addDocumentToReview(
    @Body() data: Reviewable,
    @Query('follow') follow: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const response = await this.dataClient.sendToService(data, 'POST', follow)
    if (typeof response !== 'boolean') {
      data.reviewable = response.payload
      data.createdAt = response.payload.createdAt
      this.repo.addReviewable(data).subscribe((result) => {
        const message: BackendMessage = result
          ? {
              status: 200,
              state: 'SUCCESS',
              operation: 'CREATION',
              message: 'Le document est mis en relecture',
            }
          : {
              status: 500,
              state: 'ERROR',
              operation: 'CREATION',
              message:
                "Une erreur est survenue la relecture du document n'est pas possible ",
            }
        if (message.status === 200)
          this.notifications.notifyReadyForReview(data)
        res.json(message)
      })
    } else {
      res.json({
        status: 500,
        state: 'ERROR',
        operation: 'CREATION',
        message:
          "Une erreur est survenue la relecture du document n'est pas possible ",
      })
    }
  }

  @Put('review/validate/:document/by/:owner/validate/:valid')
  validateReviewable(
    @Param('owner') uuid: string,
    @Param('document') document: string,
    @Param('valid') valid: boolean,
    @Body() comment?: ReviewComment
  ) {
    this.repo.validate(uuid, document, valid, comment)
  }
}
