import { Body, Controller, Logger, Post } from '@nestjs/common'
import { MailRepositoryService } from '../mail-repository/mail-repository.service'

@Controller('api-mail')
export class ApiMailController {
  constructor(private mailService: MailRepositoryService) {
    Logger.warn('api mail launch')
  }



  @Post('/validation')
  sendValidationMail(@Body() body) {
    this.mailService.sendMailConfirmation(body)
   }
}
